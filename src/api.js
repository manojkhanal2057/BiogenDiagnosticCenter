const base=(import.meta.env.VITE_API_BASE_URL||'').replace(/\/$/,'')
export const apiConfigured=Boolean(base)
export async function request(endpoint,data){
 if(!apiConfigured) throw new Error('API not configured')
 const response=await fetch(base+endpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)})
 if(!response.ok)throw new Error('Request failed')
 return response.json()
}
export async function getCatalog(endpoint){if(!apiConfigured)throw new Error('API not configured');const result=await fetch(base+endpoint,{headers:{Accept:'application/json'}});if(!result.ok)throw new Error('Unable to load catalog');return result.json()}
