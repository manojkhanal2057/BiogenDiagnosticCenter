// Presentation-only records. Replace names, pictures and profiles with client-approved data.
// Never mark these examples verified or published without approval.
export const team = [
  {slug:'aarav-sharma',name:'Aarav Sharma',nameNe:'आरव शर्मा',role:'Laboratory Director',roleNe:'प्रयोगशाला निर्देशक',department:'Management',departmentNe:'व्यवस्थापन',image:'team-lead',summary:'Coordinates laboratory operations, service workflows and communication with the patient support team.',summaryNe:'प्रयोगशाला सञ्चालन, सेवा प्रक्रिया तथा बिरामी सहायता टोलीसँग समन्वय।',responsibilities:['Laboratory operations','Service coordination','Quality documentation'],isVerified:false,isPublished:false},
  {slug:'anisha-koirala',name:'Anisha Koirala',nameNe:'अनिशा कोइराला',role:'Pathology Team Lead',roleNe:'प्याथोलोजी टोली प्रमुख',department:'Pathology',departmentNe:'प्याथोलोजी',image:'team-pathology',summary:'Example profile for the pathology team, with responsibility for clinical specimen workflows and result coordination.',summaryNe:'चिकित्सकीय नमुना प्रक्रिया र नतिजा समन्वय गर्ने प्याथोलोजी टोलीको नमुना प्रोफाइल।',responsibilities:['Specimen workflow','Result coordination','Laboratory documentation'],isVerified:false,isPublished:false},
  {slug:'sujan-thapa',name:'Sujan Thapa',nameNe:'सुजन थापा',role:'Laboratory Technologist',roleNe:'प्रयोगशाला प्राविधिक',department:'Laboratory',departmentNe:'प्रयोगशाला',image:'team-lab',summary:'Example profile highlighting laboratory procedures, sample handling and equipment support.',summaryNe:'प्रयोगशाला प्रक्रिया, नमुना व्यवस्थापन र उपकरण सहायताको नमुना प्रोफाइल।',responsibilities:['Sample handling','Equipment support','Laboratory records'],isVerified:false,isPublished:false},
  {slug:'rohan-bista',name:'Rohan Bista',nameNe:'रोहन बिष्ट',role:'Biochemistry Technologist',roleNe:'बायोकेमिस्ट्री प्राविधिक',department:'Laboratory',departmentNe:'प्रयोगशाला',image:'team-biochem',summary:'Sample laboratory role focused on coordinating biochemical testing workflows and documentation.',summaryNe:'जैवरासायनिक परीक्षण प्रक्रिया र कागजात समन्वयको नमुना भूमिका।',responsibilities:['Biochemistry workflows','Specimen processing','Documentation'],isVerified:false,isPublished:false},
  {slug:'priya-poudel',name:'Priya Poudel',nameNe:'प्रिया पौडेल',role:'Sample Collection Coordinator',roleNe:'नमुना संकलन संयोजक',department:'Patient Care',departmentNe:'बिरामी सेवा',image:'team-collection',summary:'Example patient care profile for arranging collection requests and explaining center-approved preparation instructions.',summaryNe:'नमुना संकलन अनुरोध र केन्द्रबाट स्वीकृत तयारी निर्देशनको नमुना प्रोफाइल।',responsibilities:['Collection enquiries','Appointment coordination','Patient communication'],isVerified:false,isPublished:false},
  {slug:'nabin-adhikari',name:'Nabin Adhikari',nameNe:'नवीन अधिकारी',role:'Patient Support Executive',roleNe:'बिरामी सहायता प्रतिनिधि',department:'Patient Care',departmentNe:'बिरामी सेवा',image:'team-support',summary:'Example support role for responding to enquiries and directing patients to the appropriate department.',summaryNe:'सोधपुछको जवाफ र सम्बन्धित विभागमा बिरामीलाई मार्गदर्शन गर्ने नमुना भूमिका।',responsibilities:['Patient enquiries','Visit coordination','Report assistance'],isVerified:false,isPublished:false},
];

export const galleryCategories=[
  {id:'all',en:'All photos',ne:'सबै तस्बिर'},
  {id:'laboratory',en:'Laboratory',ne:'प्रयोगशाला'},
  {id:'equipment',en:'Equipment',ne:'उपकरण'},
  {id:'team',en:'Our team',ne:'हाम्रो टोली'},
  {id:'collection',en:'Sample collection',ne:'नमुना संकलन'},
  {id:'patient',en:'Patient care',ne:'बिरामी सेवा'},
];
const galleryItem=(image,en,ne,category)=>({id:image,image,en,ne,category,isVerified:false,isPublished:false});
export const gallery=[
  galleryItem('hero','Clinical laboratory interior','प्रयोगशालाको भित्री भाग','laboratory'),
  galleryItem('lab-corridor','Laboratory environment','प्रयोगशालाको वातावरण','laboratory'),
  galleryItem('equipment','Laboratory equipment','प्रयोगशाला उपकरण','equipment'),
  galleryItem('microscope','Microscope workstation','माइक्रोस्कोप कार्यस्थल','equipment'),
  galleryItem('work','Laboratory professionals','प्रयोगशाला स्वास्थ्यकर्मी','team'),
  galleryItem('lab-research','Laboratory research','प्रयोगशाला अनुसन्धान','team'),
  galleryItem('sample','Specimen preparation','नमुना तयारी','collection'),
  galleryItem('collection','Sample collection process','नमुना संकलन प्रक्रिया','collection'),
  galleryItem('lab-portrait','Microscopic analysis','सूक्ष्म विश्लेषण','laboratory'),
  galleryItem('home','Patient support','बिरामी सहायता','patient'),
  galleryItem('health','Healthcare consultation','स्वास्थ्य परामर्श','patient'),
  galleryItem('analysis','Diagnostic analysis','निदान विश्लेषण','equipment'),
];

// These groupings are mock package composition, not an actual offer.
export const samplePackageTests={
  basic:['cbc','blood-sugar','urine','uric'],
  comprehensive:['cbc','blood-sugar','hba1c','thyroid','liver','kidney','lipid','urine'],
  diabetes:['blood-sugar','hba1c','kidney','lipid'],
  women:['cbc','thyroid','vitamin-d','vitamin-b12','urine'],
  men:['cbc','blood-sugar','lipid','liver','kidney'],
  senior:['cbc','blood-sugar','kidney','lipid','thyroid','urine'],
  thyroid:['thyroid','cbc'],
  heart:['lipid','blood-sugar','hba1c'],
};
export const serviceRelatedTests={
  hematology:['cbc','hba1c'],
  biochemistry:['blood-sugar','liver','kidney','lipid','uric','vitamin-d'],
  pathology:['urine','cbc'],
  microbiology:[],
  'hormone-testing':['thyroid','hormonal'],
  'diabetes-screening':['blood-sugar','hba1c'],
  immunology:[],
  'urine-stool':['urine'],
  preventive:['cbc','blood-sugar','lipid','kidney'],
};
export const galleryArea = 'Hattigauda, Budhanilkantha, Kathmandu, Nepal';
