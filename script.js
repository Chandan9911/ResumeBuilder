const form = document.getElementById('resumeForm');
const downloadBtn = document.getElementById('downloadBtn');
const preview = document.getElementById('resumePreview');

const previewMap = {
  fullName: document.getElementById('previewName'),
  email: null,
  phone: null,
  address: null,
  summary: document.getElementById('previewSummary'),
  education1: null,
  education2: null,
  experience1: null,
  experience2: null,
  skills: document.getElementById('previewSkills'),
  awards: document.getElementById('previewAwards'),
};

const previewContact = document.getElementById('previewContact');

function updatePreview() {
  const formData = new FormData(form);
  const fullName = formData.get('fullName')?.trim() || 'Your Name';
  const email = formData.get('email')?.trim() || 'email@example.com';
  const phone = formData.get('phone')?.trim() || '(123) 456-7890';
  const address = formData.get('address')?.trim() || '123 Main St, City, Country';
  const summary = formData.get('summary')?.trim() || 'A brief professional summary will appear here.';
  const education1 = formData.get('education1')?.trim();
  const education2 = formData.get('education2')?.trim();
  const experience1 = formData.get('experience1')?.trim();
  const experience2 = formData.get('experience2')?.trim();
  const skills = formData.get('skills')?.trim() || 'JavaScript, HTML, CSS';
  const awards = formData.get('awards')?.trim() || 'Add your certificates or awards here.';

  previewMap.fullName.textContent = fullName;
  previewContact.textContent = `${email} • ${phone} • ${address}`;
  previewMap.summary.textContent = summary;
  previewMap.skills.textContent = skills;
  previewMap.awards.textContent = awards;

  const educationList = document.getElementById('previewEducation');
  educationList.innerHTML = '';
  if (education1) educationList.insertAdjacentHTML('beforeend', `<li>${education1}</li>`);
  if (education2) educationList.insertAdjacentHTML('beforeend', `<li>${education2}</li>`);
  if (!education1 && !education2) educationList.innerHTML = '<li>B.Sc. in Computer Science, 2025</li>';

  const experienceList = document.getElementById('previewExperience');
  experienceList.innerHTML = '';
  if (experience1) experienceList.insertAdjacentHTML('beforeend', `<li>${experience1}</li>`);
  if (experience2) experienceList.insertAdjacentHTML('beforeend', `<li>${experience2}</li>`);
  if (!experience1 && !experience2) experienceList.innerHTML = '<li>Software intern at XYZ</li>';
}

form.addEventListener('input', updatePreview);
updatePreview();

downloadBtn.addEventListener('click', () => {
  const options = {
    margin: 0.4,
    filename: 'resume.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
  };
  html2pdf().from(preview).set(options).save();
});
