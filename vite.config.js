import path from "node:path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
export default defineConfig({plugins:[react()],resolve:{alias:{"@":path.resolve(process.cwd(),"src")},dedupe:["react","react-dom"]},server:{host:"localhost",port:5173,strictPort:true}})
