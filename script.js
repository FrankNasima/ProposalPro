let apiKey = '';

window.onload = () => {
  const saved = localStorage.getItem('pp_key');
  if (saved) {
    apiKey = saved;
    document.getElementById('api-key').value = saved;
    document.getElementById('api-status').textContent = '✓ Key saved';
    document.getElementById('api-status').classList.add('saved');
  }
};

function saveKey() {
  const val = document.getElementById('api-key').value.trim();
  if (!val.startsWith('sk-ant-')) {
    showError('That doesn\'t look like a valid Anthropic API key. It should start with sk-ant-');
    return;
  }
  apiKey = val;
  localStorage.setItem('pp_key', val);
  document.getElementById('api-status').textContent = '✓ Key saved';
  document.getElementById('api-status').classList.add('saved');
  hideError();
}

function showTab(name, btn) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.output-card').forEach(c => c.classList.remove('show'));
  btn.classList.add('active');
  document.getElementById('tab-' + name).classList.add('show');
}

function copyTab(id, btn) {
  const text = document.getElementById(id).innerText;
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = 'Copied ✓';
    setTimeout(() => btn.textContent = 'Copy', 2000);
  });
}

function showError(msg) {
  const box = document.getElementById('error-box');
  box.textContent = msg;
  box.classList.add('show');
}

function hideError() {
  document.getElementById('error-box').classList.remove('show');
}

async function generate() {
  hideError();

  if (!apiKey) {
    showError('Paste your Anthropic API key above and click Save key first.');
    return;
  }

  const clientName = document.getElementById('client-name').value.trim();
  const projectType = document.getElementById('project-type').value;
  const details = document.getElementById('details').value.trim();
  const location = document.getElementById('location').value.trim() || 'East Africa';
  const yourName = document.getElementById('your-name').value.trim() || 'Frank';

  if (!clientName || !details) {
    showError('Fill in the client name and project details before generating.');
    return;
  }

  let currency;
  if (location.includes('Kenya') || location.includes('Nairobi')) {
    currency = 'KES';
  } else if (location.includes('Uganda') || location.includes('Kampala')) {
    currency = 'UGX';
  } else if (location.includes('Nigeria') || location.includes('Lagos')) {
    currency = 'NGN';
  } else {
    currency = 'USD';
  }

  const btn = document.getElementById('gen-btn');
  btn.disabled = true;
  document.getElementById('loading').classList.add('show');
  document.getElementById('results').classList.remove('show');

  const prompt = `You are a professional freelance web developer writing business documents. Generate three documents based on:

Client: ${clientName}
Location: ${location}
Project: ${projectType}
Details: ${details}
Developer: ${yourName}

Return ONLY a valid JSON object, no markdown, no backticks, no explanation:
{
  "priceMin": number,
  "priceMax": number,
  "proposal": "full professional project proposal with greeting, project understanding, scope, deliverables, timeline, pricing, and payment terms",
  "cold": "short cold outreach message under 100 words, confident and specific to this client, not desperate",
  "followup": "follow-up message under 80 words to send if no reply after 3 days"
}

Price in ${currency}, realistic for East African freelance market. Make all three documents specific to this client, professional, and ready to send.`;

  try {
    // FAKE RESPONSE FOR TESTING - remove this block when you have API credits
    const parsed = {
      priceMin: 45000,
      priceMax: 80000,
      proposal: "Dear Mama Fina Foods,\n\nThank you for considering my services for your business website. I understand you need a professional online presence to showcase your homemade food products in Nairobi.\n\nScope of work:\n- 5-page responsive website\n- Product gallery\n- Contact form\n- Mobile-friendly design\n\nTimeline: 2 weeks\nPrice: KES 45,000 – 80,000\nPayment: 50% upfront, 50% on delivery\n\nBest regards,\nFrank",
      cold: "Hi Mama Fina Foods, I help Nairobi food businesses get more customers online. I'd love to build you a website that showcases your products and drives sales. Can we talk this week?",
      followup: "Hi again, just checking in on my website proposal for Mama Fina Foods. I have a slot opening up next week and thought of you. Would love to help you get online. Let me know!"
    };

    document.getElementById('price-tag').textContent = `💰 Suggested price: ${currency} ${parsed.priceMin} – ${currency} ${parsed.priceMax}`;
    document.getElementById('proposal-text').textContent = parsed.proposal;
    document.getElementById('cold-text').textContent = parsed.cold;
    document.getElementById('followup-text').textContent = parsed.followup;

    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.output-card').forEach(c => c.classList.remove('show'));
    document.querySelector('.tab').classList.add('active');
    document.getElementById('tab-proposal').classList.add('show');
    document.getElementById('results').classList.add('show');

  } catch (err) {
    showError('Error: ' + err.message + '. Check your API key and try again.');
  } finally {
    btn.disabled = false;
    document.getElementById('loading').classList.remove('show');
  }
}