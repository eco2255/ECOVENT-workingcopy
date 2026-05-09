import mysql from 'mysql2/promise';
import fs from 'fs';

async function extract() {
    try {
        console.log("🚀 جاري بدء استخراج كافة بيانات المشروع...");
        
        const connection = await mysql.createConnection({
            host: '127.0.0.1',
            port: 3307,
            user: 'root',
            password: 'root', 
            database: 'ecovent'
        });

        const tables = [
            'users', 
            'blog_articles', 
            'products', 
            'projects', 
            'services', 
            'siteSettings',
            'contact_requests',
            'quote_requests'
        ];
        
        let fullSql = "SET NAMES utf8mb4;\nSET FOREIGN_KEY_CHECKS = 0;\n\n";

        for (const table of tables) {
            console.log(`📦 استخراج جدول: ${table}...`);
            const [rows] = await connection.query(`SELECT * FROM ${table}`);
            
            if (rows.length > 0) {
                fullSql += `-- Data for ${table}\n`;
                rows.forEach(row => {
                    const keys = Object.keys(row).join('`, `');
                    const values = Object.values(row).map(v => {
                        if (v === null) return 'NULL';
                        if (v instanceof Date) return `'${v.toISOString().slice(0, 19).replace('T', ' ')}'`;
                        if (typeof v === 'object') return `'${JSON.stringify(v).replace(/'/g, "''")}'`;
                        return `'${String(v).replace(/'/g, "''")}'`;
                    }).join(', ');
                    fullSql += `INSERT INTO \`${table}\` (\`${keys}\`) VALUES (${values});\n`;
                });
                fullSql += `\n`;
            }
        }

        fullSql += "SET FOREIGN_KEY_CHECKS = 1;";

        fs.writeFileSync('./my_full_data.sql', fullSql);
        console.log("\n✨ اكتمل العمل! ملف my_full_data.sql جاهز الآن.");
        
        await connection.end();
    } catch (error) {
        console.error("❌ فشل الاستخراج:", error.message);
    }
}

extract();