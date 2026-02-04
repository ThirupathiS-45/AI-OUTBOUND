
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const industries = ['IT', 'Healthcare', 'Finance', 'Retail', 'Manufacturing'];
const sizes = ['Startup', 'SMB', 'Enterprise'];
const roles = ['CTO', 'IT Manager', 'Product Head', 'Founder'];
const statuses = ['New', 'Contacted', 'Responded', 'Converted'];
const regions = ['North America', 'Europe', 'APAC', 'EMEA'];

const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'Robert', 'Jessica', 'William', 'Ashley'];
const lastNames = ['Smith', 'Johnson', 'Brown', 'Williams', 'Jones', 'Miller', 'Davis', 'Garcia', 'Rodriguez', 'Wilson'];
const companies = ['TechCorp', 'MedSolution', 'FinGurus', 'ShopifyLite', 'AutoMake', 'CloudNet', 'HealthPlus', 'MoneyWise', 'StoreFront', 'BuildIt'];

function getRandom(arr: string[]) {
    return arr[Math.floor(Math.random() * arr.length)];
}

const leads = [];

for (let i = 1; i <= 60; i++) {
    const firstName = getRandom(firstNames);
    const lastName = getRandom(lastNames);
    const company = getRandom(companies) + " " + Math.floor(Math.random() * 100);

    leads.push({
        id: `LEAD-${1000 + i}`,
        companyName: company,
        industry: getRandom(industries),
        companySize: getRandom(sizes),
        contactName: `${firstName} ${lastName}`,
        contactEmail: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${company.toLowerCase().replace(/\s/g, '')}.com`,
        jobRole: getRandom(roles),
        status: getRandom(statuses),
        region: getRandom(regions),
        createdAt: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString()
    });
}

const dataDir = path.join(__dirname, '../data');
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

fs.writeFileSync(path.join(dataDir, 'leads.json'), JSON.stringify(leads, null, 2));
console.log('Successfully generated 60 leads in server/data/leads.json');
