# 🚀 Deploy Backend to Supabase - Step by Step Guide

## ⚠️ IMPORTANT: Your backend is NOT deployed yet!

The Backend Diagnostics shows errors because the Edge Function hasn't been deployed to Supabase.

---

## 📋 Quick Deploy (3 Steps)

### **Option A: Deploy via Supabase Dashboard (Recommended - No CLI needed)**

1. **Go to Supabase Dashboard**
   - Visit: https://supabase.com/dashboard/project/eqdwgpqcgmrzjoqncecs

2. **Navigate to Edge Functions**
   - Click "Edge Functions" in left sidebar
   - Click "Deploy new function" or "+" button

3. **Create/Deploy the Function**
   - **Function Name:** `make-server-0ac60871`
   - **Copy and paste** the entire content from `/supabase/functions/server/index.tsx`
   - Click "Deploy"
   - Wait 10-15 seconds for deployment

4. **Verify Deployment**
   - Open this URL in browser: 
     ```
     https://eqdwgpqcgmrzjoqncecs.supabase.co/functions/v1/make-server-0ac60871/health
     ```
   - Should see: `{"status":"healthy","timestamp":"...","message":"Agro Tracker Backend is running"}`

5. **Refresh Admin Panel**
   - Go back to your Agro Tracker app
   - Open Admin Panel
   - Click "Try Again" or "Refresh Data"
   - Should now show **🟢 Live** badge!

---

### **Option B: Deploy via Supabase CLI (Advanced)**

#### **Prerequisites:**
```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Link your project
supabase link --project-ref eqdwgpqcgmrzjoqncecs
```

#### **Deploy Command:**
```bash
# From your project root directory
supabase functions deploy make-server-0ac60871
```

#### **Verify:**
```bash
# Test the health endpoint
curl https://eqdwgpqcgmrzjoqncecs.supabase.co/functions/v1/make-server-0ac60871/health
```

---

## 🗄️ Create Database Table (One-time setup)

The backend uses a KV store table. Create it if it doesn't exist:

### **Via Supabase Dashboard:**

1. Go to: https://supabase.com/dashboard/project/eqdwgpqcgmrzjoqncecs/database/tables

2. Click **"New table"**

3. **Table settings:**
   - **Name:** `kv_store_0ac60871`
   - **Columns:**
     - Column 1: `key` (TEXT, Primary Key, NOT NULL)
     - Column 2: `value` (JSONB, NOT NULL)
   - **Enable RLS:** OFF (for simplicity)

4. Click **"Save"**

### **Via SQL Editor:**

1. Go to: https://supabase.com/dashboard/project/eqdwgpqcgmrzjoqncecs/sql/new

2. Paste this SQL:
   ```sql
   CREATE TABLE IF NOT EXISTS kv_store_0ac60871 (
     key TEXT NOT NULL PRIMARY KEY,
     value JSONB NOT NULL
   );
   ```

3. Click **"Run"**

---

## ✅ Verification Checklist

After deployment, verify everything works:

- [ ] **Health Endpoint Test:**
  ```
  https://eqdwgpqcgmrzjoqncecs.supabase.co/functions/v1/make-server-0ac60871/health
  ```
  ✅ Should return: `{"status":"healthy",...}`

- [ ] **Farmers Endpoint Test:**
  ```
  https://eqdwgpqcgmrzjoqncecs.supabase.co/functions/v1/make-server-0ac60871/farmers
  ```
  ✅ Should return: `{"success":true,"count":0,"farmers":[]}`

- [ ] **Admin Panel:**
  - Open Admin Panel in app
  - Click "Run Tests" in Backend Diagnostics
  - All tests should pass ✅
  - Badge should show **🟢 Live**

- [ ] **Register Test Farmer:**
  - Complete farmer registration
  - Check browser console for success message
  - Farmer should appear in Admin Panel

---

## 🐛 Troubleshooting

### **Error: "Function not found" (404)**

**Cause:** Edge Function not deployed

**Solution:** Deploy using Option A or B above

---

### **Error: "Table kv_store_0ac60871 does not exist"**

**Cause:** Database table not created

**Solution:** Create table using SQL above

---

### **Error: "Permission denied"**

**Cause:** RLS (Row Level Security) enabled without policies

**Solution:** 
1. Go to Database → Tables → `kv_store_0ac60871`
2. Click "⋮" menu → Edit table
3. Disable RLS
4. Save

---

### **Edge Function Logs:**

To see what's happening in the backend:

1. Dashboard → Edge Functions → `make-server-0ac60871`
2. Click "Logs" tab
3. Check for errors

---

## 🎉 Success!

Once deployed, you should see:

1. ✅ Admin Panel shows **🟢 Live** badge
2. ✅ Backend Diagnostics: All tests pass
3. ✅ Farmers can register and data saves
4. ✅ Admin can view all registered farmers

---

## 📞 Need Help?

If you're still having issues:

1. **Check Edge Function Logs:**
   - Dashboard → Edge Functions → Logs

2. **Check Browser Console:**
   - Press F12 → Console tab
   - Look for error messages

3. **Run Backend Diagnostics:**
   - Admin Panel → Click "Run Tests"
   - Share results

---

**Your Project ID:** `eqdwgpqcgmrzjoqncecs`

**Backend URL:** `https://eqdwgpqcgmrzjoqncecs.supabase.co/functions/v1/make-server-0ac60871`

**Dashboard:** https://supabase.com/dashboard/project/eqdwgpqcgmrzjoqncecs
