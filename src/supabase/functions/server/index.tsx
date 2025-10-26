import { Hono } from 'npm:hono';
import { logger } from 'npm:hono/logger';
import { cors } from 'npm:hono/cors';
import { createClient } from 'npm:@supabase/supabase-js@2.47.10';
import * as kv from './kv_store.tsx';

const app = new Hono();

// Middleware
app.use('*', cors({
  origin: ['*'],
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization']
}));
app.use('*', logger(console.log));

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

// Health check
app.get('/make-server-0ac60871/health', (c) => {
  console.log('Health check requested');
  return c.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    message: 'Agro Tracker Backend is running'
  });
});

// Save farmer data
app.post('/make-server-0ac60871/farmer', async (c) => {
  try {
    const farmerData = await c.req.json();
    
    console.log('Received farmer data:', JSON.stringify(farmerData, null, 2));
    
    // Generate unique ID for farmer
    const farmerId = `farmer_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Add metadata and ensure all important fields are present
    const enrichedData = {
      ...farmerData,
      id: farmerId,
      createdAt: farmerData.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Store in KV store
    await kv.set(farmerId, enrichedData);
    
    console.log(`Farmer data saved successfully: ${farmerId}, Name: ${enrichedData.name}, Email: ${enrichedData.email}`);
    
    return c.json({ 
      success: true, 
      message: 'Farmer data saved successfully',
      farmerId: farmerId 
    });
    
  } catch (error) {
    console.log(`Error saving farmer data: ${error}`);
    return c.json({ 
      success: false, 
      message: 'Failed to save farmer data',
      error: error.message 
    }, 500);
  }
});

// Get all farmers data
app.get('/make-server-0ac60871/farmers', async (c) => {
  try {
    console.log('Fetching all farmers from KV store...');
    
    // Get all farmer records
    const farmers = await kv.getByPrefix('farmer_');
    
    console.log(`Retrieved ${farmers.length} farmer records from backend`);
    
    if (farmers.length > 0) {
      console.log('Sample farmer data:', JSON.stringify(farmers[0], null, 2));
    }
    
    // Sort by creation date (newest first)
    const sortedFarmers = farmers.sort((a, b) => 
      new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
    
    return c.json({ 
      success: true, 
      count: sortedFarmers.length,
      farmers: sortedFarmers
    });
    
  } catch (error) {
    console.log(`Error retrieving farmers: ${error}`);
    return c.json({ 
      success: false, 
      message: 'Failed to retrieve farmers data',
      error: error.message 
    }, 500);
  }
});

// Get specific farmer data
app.get('/make-server-0ac60871/farmer/:id', async (c) => {
  try {
    const farmerId = c.req.param('id');
    const farmer = await kv.get(farmerId);
    
    if (!farmer) {
      return c.json({ 
        success: false, 
        message: 'Farmer not found' 
      }, 404);
    }
    
    console.log(`Retrieved farmer: ${farmerId}`);
    
    return c.json({ 
      success: true, 
      farmer: farmer 
    });
    
  } catch (error) {
    console.log(`Error retrieving farmer: ${error}`);
    return c.json({ 
      success: false, 
      message: 'Failed to retrieve farmer data',
      error: error.message 
    }, 500);
  }
});

// Update farmer data
app.put('/make-server-0ac60871/farmer/:id', async (c) => {
  try {
    const farmerId = c.req.param('id');
    const updateData = await c.req.json();
    
    // Get existing farmer data
    const existingFarmer = await kv.get(farmerId);
    if (!existingFarmer) {
      return c.json({ 
        success: false, 
        message: 'Farmer not found' 
      }, 404);
    }
    
    // Merge with update data
    const updatedFarmer = {
      ...existingFarmer,
      ...updateData,
      id: farmerId, // Preserve ID
      createdAt: existingFarmer.createdAt, // Preserve creation date
      updatedAt: new Date().toISOString()
    };
    
    // Store updated data
    await kv.set(farmerId, updatedFarmer);
    
    console.log(`Farmer updated: ${farmerId}`);
    
    return c.json({ 
      success: true, 
      message: 'Farmer data updated successfully',
      farmer: updatedFarmer 
    });
    
  } catch (error) {
    console.log(`Error updating farmer: ${error}`);
    return c.json({ 
      success: false, 
      message: 'Failed to update farmer data',
      error: error.message 
    }, 500);
  }
});

// Delete farmer data
app.delete('/make-server-0ac60871/farmer/:id', async (c) => {
  try {
    const farmerId = c.req.param('id');
    
    // Check if farmer exists
    const farmer = await kv.get(farmerId);
    if (!farmer) {
      return c.json({ 
        success: false, 
        message: 'Farmer not found' 
      }, 404);
    }
    
    // Delete farmer data
    await kv.del(farmerId);
    
    console.log(`Farmer deleted: ${farmerId}`);
    
    return c.json({ 
      success: true, 
      message: 'Farmer data deleted successfully' 
    });
    
  } catch (error) {
    console.log(`Error deleting farmer: ${error}`);
    return c.json({ 
      success: false, 
      message: 'Failed to delete farmer data',
      error: error.message 
    }, 500);
  }
});

// Get farmer statistics
app.get('/make-server-0ac60871/stats', async (c) => {
  try {
    const farmers = await kv.getByPrefix('farmer_');
    
    // Calculate statistics
    const stats = {
      totalFarmers: farmers.length,
      cropDistribution: {},
      avgLandArea: 0,
      recentRegistrations: 0
    };
    
    let totalLandArea = 0;
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    
    farmers.forEach(farmer => {
      // Crop distribution
      if (farmer.crop) {
        stats.cropDistribution[farmer.crop] = (stats.cropDistribution[farmer.crop] || 0) + 1;
      }
      
      // Land area calculation
      if (farmer.landArea && !isNaN(farmer.landArea)) {
        totalLandArea += parseFloat(farmer.landArea);
      }
      
      // Recent registrations
      if (new Date(farmer.createdAt) > oneWeekAgo) {
        stats.recentRegistrations++;
      }
    });
    
    stats.avgLandArea = farmers.length > 0 ? (totalLandArea / farmers.length).toFixed(2) : 0;
    
    console.log(`Statistics calculated for ${farmers.length} farmers`);
    
    return c.json({ 
      success: true, 
      stats: stats 
    });
    
  } catch (error) {
    console.log(`Error calculating stats: ${error}`);
    return c.json({ 
      success: false, 
      message: 'Failed to calculate statistics',
      error: error.message 
    }, 500);
  }
});

// Search farmers
app.get('/make-server-0ac60871/search', async (c) => {
  try {
    const query = c.req.query('q')?.toLowerCase() || '';
    const crop = c.req.query('crop')?.toLowerCase() || '';
    const location = c.req.query('location')?.toLowerCase() || '';
    
    const farmers = await kv.getByPrefix('farmer_');
    
    let filteredFarmers = farmers;
    
    // Apply filters
    if (query) {
      filteredFarmers = filteredFarmers.filter(farmer => 
        (farmer.name && farmer.name.toLowerCase().includes(query)) ||
        (farmer.location && farmer.location.toLowerCase().includes(query)) ||
        (farmer.crop && farmer.crop.toLowerCase().includes(query))
      );
    }
    
    if (crop) {
      filteredFarmers = filteredFarmers.filter(farmer => 
        farmer.crop && farmer.crop.toLowerCase().includes(crop)
      );
    }
    
    if (location) {
      filteredFarmers = filteredFarmers.filter(farmer => 
        farmer.location && farmer.location.toLowerCase().includes(location)
      );
    }
    
    // Sort by creation date (newest first)
    filteredFarmers.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    
    console.log(`Search completed: ${filteredFarmers.length} results for query "${query}"`);
    
    return c.json({ 
      success: true, 
      farmers: filteredFarmers,
      total: filteredFarmers.length 
    });
    
  } catch (error) {
    console.log(`Error searching farmers: ${error}`);
    return c.json({ 
      success: false, 
      message: 'Failed to search farmers',
      error: error.message 
    }, 500);
  }
});

console.log('🚀 Agro Tracker Backend Server Starting...');
console.log('📡 Available endpoints:');
console.log('  - GET  /make-server-0ac60871/health');
console.log('  - GET  /make-server-0ac60871/farmers');
console.log('  - POST /make-server-0ac60871/farmer');
console.log('  - GET  /make-server-0ac60871/farmer/:id');
console.log('  - PUT  /make-server-0ac60871/farmer/:id');
console.log('  - DELETE /make-server-0ac60871/farmer/:id');
console.log('  - GET  /make-server-0ac60871/stats');
console.log('  - GET  /make-server-0ac60871/search');
console.log('✅ Server is ready to accept requests');

Deno.serve(app.fetch);