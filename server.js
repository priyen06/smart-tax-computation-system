const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ─── DATASET (TaxTruth CSV parsed inline) ───
const DATASET = [
  {id:1,type:"Poor",profession:"Delivery Partner",income:8701,tax:871,gst:"Petrol,Electricity,Fuel,Internet,Mobile Recharge",govtBenefit:"Yes",exploited:"Yes",location:"Jaipur, RJ"},
  {id:2,type:"Poor",profession:"Startup Founder",income:14874,tax:609,gst:"Cooking Gas,Mobile Recharge,Electricity,Medical Supplies",govtBenefit:"Yes",exploited:"Yes",location:"Vijayawada, AP"},
  {id:3,type:"Poor",profession:"Street Vendor",income:14429,tax:871,gst:"Electricity,Internet,Clothing,Cooking Gas",govtBenefit:"Yes",exploited:"Yes",location:"Hyderabad, TS"},
  {id:4,type:"Poor",profession:"Software Developer",income:11177,tax:893,gst:"Electricity,Internet,Cooking Gas,Basic Groceries",govtBenefit:"No",exploited:"Yes",location:"Bangalore, KA"},
  {id:5,type:"MiddleClass",profession:"Farmer",income:37575,tax:6738,gst:"Medical Supplies,Basic Groceries,Petrol,Food",govtBenefit:"Yes",exploited:"Yes",location:"Ahmedabad, GJ"},
  {id:6,type:"Rich",profession:"Delivery Partner",income:174371,tax:21879,gst:"Mobile Recharge,Internet,Cooking Gas,Basic Groceries",govtBenefit:"No",exploited:"Maybe",location:"Amritsar, PB"},
  {id:7,type:"Rich",profession:"Street Vendor",income:134059,tax:11377,gst:"Basic Groceries,Internet",govtBenefit:"No",exploited:"Maybe",location:"Amritsar, PB"},
  {id:8,type:"Rich",profession:"Rickshaw Puller",income:113658,tax:7954,gst:"Petrol,Electricity,Clothing,Internet,Basic Groceries",govtBenefit:"No",exploited:"Maybe",location:"Ahmedabad, GJ"},
  {id:9,type:"MiddleClass",profession:"Nurse",income:45227,tax:6633,gst:"Basic Groceries,Medical Supplies,Petrol,Internet,Cooking Gas",govtBenefit:"Yes",exploited:"Yes",location:"Amritsar, PB"},
  {id:10,type:"Rich",profession:"Rickshaw Puller",income:95738,tax:16672,gst:"Mobile Recharge,Medical Supplies",govtBenefit:"No",exploited:"No",location:"Amritsar, PB"},
  {id:11,type:"MiddleClass",profession:"Corporate Manager",income:29900,tax:3792,gst:"Basic Groceries,Mobile Recharge,Electricity,Medical Supplies",govtBenefit:"No",exploited:"Yes",location:"Amritsar, PB"},
  {id:12,type:"Rich",profession:"Electrician",income:184739,tax:11354,gst:"Food,Mobile Recharge,Internet,Petrol,Medical Supplies",govtBenefit:"Yes",exploited:"Maybe",location:"Patna, BR"},
  {id:13,type:"Rich",profession:"Freelancer",income:71124,tax:15927,gst:"Internet,Cooking Gas,Electricity",govtBenefit:"No",exploited:"No",location:"Nagpur, MH"},
  {id:14,type:"Poor",profession:"Security Guard",income:9179,tax:497,gst:"Mobile Recharge,Fuel,Cooking Gas,Internet,Basic Groceries",govtBenefit:"Yes",exploited:"Yes",location:"Bangalore, KA"},
  {id:15,type:"Poor",profession:"Electrician",income:14347,tax:730,gst:"Food,Clothing,Petrol,Fuel",govtBenefit:"Yes",exploited:"Yes",location:"Indore, MP"},
  {id:16,type:"MiddleClass",profession:"Freelancer",income:21403,tax:7124,gst:"Electricity,Fuel,Clothing",govtBenefit:"Yes",exploited:"Yes",location:"Pune, MH"},
  {id:17,type:"Poor",profession:"Startup Founder",income:6088,tax:471,gst:"Basic Groceries,Fuel,Electricity,Cooking Gas,Medical Supplies",govtBenefit:"No",exploited:"Yes",location:"Ranchi, JH"},
  {id:18,type:"Poor",profession:"Nurse",income:11264,tax:517,gst:"Petrol,Mobile Recharge,Basic Groceries",govtBenefit:"No",exploited:"Yes",location:"Coimbatore, TN"},
  {id:19,type:"Poor",profession:"Nurse",income:11601,tax:751,gst:"Mobile Recharge,Food,Clothing",govtBenefit:"No",exploited:"Yes",location:"Mumbai, MH"},
  {id:20,type:"Billionaire",profession:"Rickshaw Puller",income:96818535,tax:0,gst:"Clothing,Fuel",govtBenefit:"No",exploited:"No",location:"Nagpur, MH"},
  {id:21,type:"Poor",profession:"Real Estate Agent",income:14312,tax:697,gst:"Clothing,Cooking Gas,Petrol",govtBenefit:"No",exploited:"Yes",location:"Bangalore, KA"},
  {id:22,type:"MiddleClass",profession:"Delivery Partner",income:41374,tax:5086,gst:"Internet,Basic Groceries,Clothing,Mobile Recharge,Food",govtBenefit:"No",exploited:"Yes",location:"Guwahati, AS"},
  {id:23,type:"MiddleClass",profession:"Startup Founder",income:38073,tax:4949,gst:"Fuel,Medical Supplies",govtBenefit:"No",exploited:"Yes",location:"Coimbatore, TN"},
  {id:24,type:"MiddleClass",profession:"Freelancer",income:34466,tax:5934,gst:"Basic Groceries,Cooking Gas,Petrol",govtBenefit:"No",exploited:"Yes",location:"Hyderabad, TS"},
  {id:25,type:"Rich",profession:"Small Shop Owner",income:160784,tax:13021,gst:"Food,Internet,Basic Groceries,Medical Supplies,Petrol",govtBenefit:"Yes",exploited:"Maybe",location:"Amritsar, PB"},
  {id:26,type:"Rich",profession:"IT Engineer",income:65454,tax:24370,gst:"Cooking Gas,Basic Groceries,Mobile Recharge,Electricity",govtBenefit:"Yes",exploited:"No",location:"Pune, MH"},
  {id:27,type:"Poor",profession:"Labourer",income:11614,tax:436,gst:"Food,Medical Supplies,Mobile Recharge",govtBenefit:"Yes",exploited:"Yes",location:"Guwahati, AS"},
  {id:28,type:"MiddleClass",profession:"Street Vendor",income:31395,tax:2616,gst:"Fuel,Basic Groceries,Mobile Recharge,Petrol",govtBenefit:"No",exploited:"Yes",location:"Kolkata, WB"},
  {id:29,type:"MiddleClass",profession:"Nurse",income:43179,tax:5729,gst:"Petrol,Basic Groceries,Medical Supplies,Mobile Recharge,Food",govtBenefit:"No",exploited:"Yes",location:"Bhopal, MP"},
  {id:30,type:"MiddleClass",profession:"Software Developer",income:28150,tax:7025,gst:"Clothing,Internet,Cooking Gas",govtBenefit:"Yes",exploited:"Yes",location:"Surat, GJ"},
  {id:31,type:"MiddleClass",profession:"Rickshaw Puller",income:26133,tax:4830,gst:"Fuel,Petrol,Mobile Recharge,Electricity,Internet",govtBenefit:"Yes",exploited:"Yes",location:"Lucknow, UP"},
  {id:32,type:"MiddleClass",profession:"IT Engineer",income:23026,tax:3808,gst:"Clothing,Medical Supplies,Mobile Recharge,Basic Groceries",govtBenefit:"No",exploited:"Yes",location:"Pune, MH"},
  {id:33,type:"Poor",profession:"Electrician",income:6762,tax:877,gst:"Medical Supplies,Mobile Recharge,Cooking Gas",govtBenefit:"Yes",exploited:"Yes",location:"Delhi, DL"},
  {id:34,type:"Rich",profession:"Small Shop Owner",income:128317,tax:18158,gst:"Mobile Recharge,Fuel,Food,Electricity,Cooking Gas",govtBenefit:"No",exploited:"Maybe",location:"Bangalore, KA"},
  {id:35,type:"MiddleClass",profession:"Electrician",income:38759,tax:3889,gst:"Medical Supplies,Internet,Mobile Recharge",govtBenefit:"Yes",exploited:"Yes",location:"Ranchi, JH"},
  {id:36,type:"MiddleClass",profession:"Delivery Partner",income:45335,tax:7980,gst:"Food,Cooking Gas",govtBenefit:"No",exploited:"Yes",location:"Bhopal, MP"},
  {id:37,type:"MiddleClass",profession:"Teacher",income:26830,tax:6012,gst:"Clothing,Electricity,Petrol",govtBenefit:"No",exploited:"Yes",location:"Coimbatore, TN"},
  {id:38,type:"MiddleClass",profession:"Startup Founder",income:32596,tax:4992,gst:"Internet,Petrol,Fuel",govtBenefit:"Yes",exploited:"Yes",location:"Ahmedabad, GJ"},
  {id:39,type:"Rich",profession:"Delivery Partner",income:146076,tax:6235,gst:"Petrol,Cooking Gas,Food",govtBenefit:"Yes",exploited:"Maybe",location:"Vijayawada, AP"},
  {id:40,type:"Rich",profession:"IT Engineer",income:86314,tax:18545,gst:"Mobile Recharge,Cooking Gas",govtBenefit:"No",exploited:"No",location:"Bhopal, MP"},
  {id:41,type:"Billionaire",profession:"Electrician",income:11112107,tax:24453,gst:"Electricity,Clothing",govtBenefit:"No",exploited:"No",location:"Ranchi, JH"},
  {id:42,type:"Rich",profession:"Auto Driver",income:185718,tax:17855,gst:"Mobile Recharge,Food,Internet",govtBenefit:"No",exploited:"Maybe",location:"Surat, GJ"},
  {id:43,type:"MiddleClass",profession:"Nurse",income:32311,tax:6064,gst:"Cooking Gas,Fuel,Clothing,Electricity",govtBenefit:"Yes",exploited:"Yes",location:"Lucknow, UP"},
  {id:44,type:"Poor",profession:"IT Engineer",income:7159,tax:944,gst:"Food,Petrol",govtBenefit:"No",exploited:"Yes",location:"Delhi, DL"},
  {id:45,type:"Rich",profession:"Rickshaw Puller",income:114656,tax:12833,gst:"Petrol,Mobile Recharge,Clothing,Electricity,Cooking Gas",govtBenefit:"Yes",exploited:"No",location:"Surat, GJ"},
  {id:46,type:"Poor",profession:"Street Vendor",income:9843,tax:550,gst:"Petrol,Electricity,Basic Groceries,Medical Supplies,Clothing",govtBenefit:"Yes",exploited:"Yes",location:"Ahmedabad, GJ"},
  {id:47,type:"Poor",profession:"Startup Founder",income:8821,tax:469,gst:"Mobile Recharge,Clothing,Cooking Gas,Petrol,Basic Groceries",govtBenefit:"Yes",exploited:"Yes",location:"Indore, MP"},
  {id:48,type:"MiddleClass",profession:"Electrician",income:31287,tax:2975,gst:"Cooking Gas,Medical Supplies,Fuel,Petrol,Food",govtBenefit:"Yes",exploited:"Yes",location:"Patna, BR"},
  {id:49,type:"Poor",profession:"Rickshaw Puller",income:6837,tax:925,gst:"Medical Supplies,Fuel,Internet",govtBenefit:"No",exploited:"Yes",location:"Chennai, TN"},
  {id:50,type:"MiddleClass",profession:"Street Vendor",income:49299,tax:2765,gst:"Basic Groceries,Cooking Gas,Mobile Recharge,Internet",govtBenefit:"Yes",exploited:"Yes",location:"Indore, MP"},
  {id:51,type:"Rich",profession:"Labourer",income:172740,tax:13604,gst:"Food,Internet,Basic Groceries,Petrol",govtBenefit:"Yes",exploited:"No",location:"Amritsar, PB"},
  {id:52,type:"Rich",profession:"Nurse",income:141076,tax:15193,gst:"Cooking Gas,Internet",govtBenefit:"Yes",exploited:"Maybe",location:"Delhi, DL"},
  {id:53,type:"MiddleClass",profession:"Construction Worker",income:22802,tax:5555,gst:"Clothing,Medical Supplies,Electricity",govtBenefit:"No",exploited:"Yes",location:"Indore, MP"},
  {id:54,type:"Poor",profession:"Corporate Manager",income:9968,tax:738,gst:"Petrol,Internet,Fuel",govtBenefit:"Yes",exploited:"Yes",location:"Patna, BR"},
  {id:55,type:"Rich",profession:"Real Estate Agent",income:72572,tax:18270,gst:"Basic Groceries,Medical Supplies,Food,Fuel,Mobile Recharge",govtBenefit:"No",exploited:"Maybe",location:"Kolkata, WB"},
  {id:196,type:"Poor",profession:"Street Vendor",income:14057,tax:553,gst:"Cooking Gas,Food",govtBenefit:"No",exploited:"Yes",location:"Hyderabad, TS"},
  {id:197,type:"MiddleClass",profession:"Small Shop Owner",income:26769,tax:4960,gst:"Electricity,Mobile Recharge,Fuel,Clothing",govtBenefit:"Yes",exploited:"Yes",location:"Chennai, TN"},
  {id:199,type:"Rich",profession:"IT Engineer",income:175739,tax:17110,gst:"Clothing,Mobile Recharge,Basic Groceries,Cooking Gas",govtBenefit:"No",exploited:"No",location:"Pune, MH"},
  {id:200,type:"MiddleClass",profession:"Freelancer",income:45758,tax:7709,gst:"Food,Medical Supplies",govtBenefit:"Yes",exploited:"Yes",location:"Ranchi, JH"},
  {id:201,type:"Poor",profession:"Freelancer",income:6856,tax:870,gst:"Mobile Recharge,Cooking Gas,Petrol,Food,Fuel",govtBenefit:"No",exploited:"Yes",location:"Mumbai, MH"},
  {id:222,type:"Billionaire",profession:"Real Estate Agent",income:98511309,tax:45162,gst:"Medical Supplies,Internet,Petrol,Basic Groceries,Clothing",govtBenefit:"Yes",exploited:"Maybe",location:"Bhopal, MP"},
  {id:232,type:"Billionaire",profession:"IT Engineer",income:79968159,tax:0,gst:"Food,Mobile Recharge",govtBenefit:"Yes",exploited:"No",location:"Nagpur, MH"},
  {id:235,type:"Billionaire",profession:"Security Guard",income:86728217,tax:0,gst:"Mobile Recharge,Internet",govtBenefit:"No",exploited:"Maybe",location:"Coimbatore, TN"},
];

// ─── TAX COMPUTATION ENGINE (Java OOP logic in JS) ───
const TAX_SLABS = [
  { min: 0,       max: 300000,  rate: 0.00 },
  { min: 300000,  max: 700000,  rate: 0.05 },
  { min: 700000,  max: 1000000, rate: 0.10 },
  { min: 1000000, max: 1200000, rate: 0.15 },
  { min: 1200000, max: 1500000, rate: 0.20 },
  { min: 1500000, max: Infinity,rate: 0.30 },
];

function computeIncomeTax(annualIncome) {
  let totalTax = 0;
  const breakdown = [];
  for (const slab of TAX_SLABS) {
    if (annualIncome <= slab.min) break;
    const taxableInSlab = Math.min(annualIncome, slab.max) - slab.min;
    const taxInSlab = taxableInSlab * slab.rate;
    if (taxableInSlab > 0) {
      breakdown.push({
        range: `₹${(slab.min/100000).toFixed(1)}L – ${slab.max === Infinity ? 'above' : '₹'+(slab.max/100000).toFixed(1)+'L'}`,
        rate: `${slab.rate * 100}%`,
        taxableAmount: Math.round(taxableInSlab),
        taxAmount: Math.round(taxInSlab),
      });
    }
    totalTax += taxInSlab;
  }
  return { totalTax: Math.round(totalTax), breakdown };
}

function classifyIncomePattern(cv) {
  if (cv < 0.10) return { type: 'STABLE',   color: '#69db7c', desc: 'Salaried / Govt Employee' };
  if (cv < 0.30) return { type: 'MODERATE', color: '#f6a623', desc: 'Business / Self-employed' };
  return             { type: 'VOLATILE',  color: '#ff6b6b', desc: 'Freelancer / Gig Worker' };
}

function getSimilarProfiles(profession, incomeClass, monthlyIncome) {
  return DATASET
    .filter(d => d.profession === profession || d.type === incomeClass)
    .filter(d => d.income < 1000000)
    .slice(0, 5)
    .map(d => ({
      id: d.id, type: d.type, profession: d.profession,
      income: d.income, tax: d.tax,
      effRate: ((d.tax / d.income) * 100).toFixed(1),
      exploited: d.exploited, location: d.location
    }));
}

// ─── API ROUTES ───

// POST /api/compute-tax
app.post('/api/compute-tax', (req, res) => {
  try {
    const { name, incomeClass, profession, monthlyIncome, variability, deductions, city } = req.body;

    if (!monthlyIncome || monthlyIncome <= 0) return res.status(400).json({ error: 'Invalid income' });

    const cvMap = { stable: 0.05, moderate: 0.20, volatile: 0.40 };
    const cv = cvMap[variability] || 0.10;
    const stdDev = monthlyIncome * cv;
    const annualGross = monthlyIncome * 12;
    const standardDeduction = 50000;
    const totalDeductions = (deductions || 0) + standardDeduction;
    const taxableIncome = Math.max(0, annualGross - totalDeductions);

    const { totalTax, breakdown } = computeIncomeTax(taxableIncome);
    const { totalTax: bestTax }   = computeIncomeTax(Math.max(0, (monthlyIncome - stdDev) * 12 - totalDeductions));
    const { totalTax: worstTax }  = computeIncomeTax(Math.max(0, (monthlyIncome + stdDev) * 12 - totalDeductions));

    const effRate = annualGross > 0 ? ((totalTax / annualGross) * 100).toFixed(2) : 0;
    const marginalRate = breakdown.length > 0 ? breakdown[breakdown.length - 1].rate : '0%';
    const ci95 = Math.round(1.96 * stdDev * Math.sqrt(12));
    const pattern = classifyIncomePattern(cv);
    const similarProfiles = getSimilarProfiles(profession, incomeClass, monthlyIncome);

    // Dataset comparison
    const classGroup = DATASET.filter(d => d.type === incomeClass && d.income < 1000000);
    const avgClassIncome = classGroup.length ? Math.round(classGroup.reduce((s,d) => s+d.income, 0) / classGroup.length) : 0;
    const avgClassTaxRate = classGroup.length ? ((classGroup.reduce((s,d) => s+(d.tax/d.income), 0) / classGroup.length) * 100).toFixed(1) : 0;

    res.json({
      taxpayer: { name, incomeClass, profession, city },
      incomeAnalysis: {
        monthlyMean: Math.round(monthlyIncome),
        stdDeviation: Math.round(stdDev),
        annualGross: Math.round(annualGross),
        ci95Low: Math.round(annualGross - ci95),
        ci95High: Math.round(annualGross + ci95),
        pattern,
        cv: cv.toFixed(2)
      },
      taxComputation: {
        grossIncome: Math.round(annualGross),
        totalDeductions,
        taxableIncome: Math.round(taxableIncome),
        totalTax,
        effectiveRate: effRate,
        marginalRate,
        breakdown,
        bestCaseTax: bestTax,
        worstCaseTax: worstTax,
        monthlySavings: Math.round(totalTax / 12),
      },
      datasetComparison: {
        avgClassIncome,
        avgClassTaxRate,
        yourVsAvgIncome: ((monthlyIncome / (avgClassIncome || 1) - 1) * 100).toFixed(1),
      },
      similarProfiles,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/dashboard
app.get('/api/dashboard', (req, res) => {
  const classes = ['Poor','MiddleClass','Rich','Billionaire'];
  const nonBillionaires = DATASET.filter(d => d.income < 5000000);

  const classStats = classes.map(c => {
    const grp = DATASET.filter(d => d.type === c);
    const nonBgrp = grp.filter(d => d.income < 5000000);
    const avgIncome = grp.length ? Math.round(grp.reduce((s,d)=>s+d.income,0)/grp.length) : 0;
    const avgTax = grp.length ? Math.round(grp.reduce((s,d)=>s+d.tax,0)/grp.length) : 0;
    const avgRate = nonBgrp.length ? ((nonBgrp.reduce((s,d)=>s+(d.tax/d.income),0)/nonBgrp.length)*100).toFixed(1) : 0;
    const exploitedPct = grp.length ? ((grp.filter(d=>d.exploited==='Yes').length/grp.length)*100).toFixed(0) : 0;
    return { class: c, count: grp.length, avgIncome, avgTax, avgRate, exploitedPct };
  });

  const exploitCount = {
    Yes:   DATASET.filter(d=>d.exploited==='Yes').length,
    No:    DATASET.filter(d=>d.exploited==='No').length,
    Maybe: DATASET.filter(d=>d.exploited==='Maybe').length,
  };

  const professions = [...new Set(DATASET.map(d=>d.profession))];
  const profStats = professions.map(p => {
    const grp = DATASET.filter(d=>d.profession===p && d.income < 500000);
    if (!grp.length) return null;
    return { profession: p, avgIncome: Math.round(grp.reduce((s,d)=>s+d.income,0)/grp.length), count: grp.length };
  }).filter(Boolean).sort((a,b)=>b.avgIncome-a.avgIncome).slice(0,10);

  res.json({ classStats, exploitCount, profStats, totalRecords: DATASET.length });
});

// GET /api/records
app.get('/api/records', (req, res) => {
  const { type, page = 1, limit = 15 } = req.query;
  let filtered = type && type !== 'All' ? DATASET.filter(d => d.type === type) : DATASET;
  const total = filtered.length;
  const start = (parseInt(page) - 1) * parseInt(limit);
  const data = filtered.slice(start, start + parseInt(limit)).map(d => ({
    ...d,
    effRate: ((d.tax / d.income) * 100).toFixed(1)
  }));
  res.json({ data, total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) });
});

// GET /api/stats/summary
app.get('/api/stats/summary', (req, res) => {
  const total = DATASET.length;
  const exploited = DATASET.filter(d => d.exploited === 'Yes').length;
  const billionaires = DATASET.filter(d => d.type === 'Billionaire');
  const billTaxZero = billionaires.filter(d => d.tax === 0).length;
  const avgRate = (DATASET.filter(d=>d.income<1000000).reduce((s,d)=>s+(d.tax/d.income),0)/DATASET.filter(d=>d.income<1000000).length*100).toFixed(1);
  res.json({ total, exploited, exploitedPct: ((exploited/total)*100).toFixed(0), billionaires: billionaires.length, billTaxZero, avgRate });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`\n✅ TaxIQ Server running at http://localhost:${PORT}\n`));
