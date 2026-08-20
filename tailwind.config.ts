import type { Config } from 'tailwindcss';
const config: Config = { content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { brand: {50:'#effaf9',100:'#d8f2ef',500:'#168a8b',600:'#0f7478',700:'#0c5e63'}, surface:'#ffffff', canvas:'#f6f9f9', ink:'#173235', muted:'#667b7d', line:'#dce8e7', success:'#15803d', warning:'#b45309', danger:'#be3d49'}, boxShadow:{card:'0 1px 2px rgba(23,50,53,.04), 0 10px 28px rgba(23,50,53,.045)'} } }, plugins: [] };
export default config;
