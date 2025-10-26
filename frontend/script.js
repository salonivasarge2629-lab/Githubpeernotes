// Example: Fetch notes
   async function fetchNotes() {
       const response = await fetch('http://localhost:5000/notes/feed');
       const notes = await response.json();
       // Render notes in DOM
   }
   // Summarize note
   async function summarize(text) {
       const response = await fetch('http://localhost:5000/summarize', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify({ text })
       });
       const summary = await response.text();
       alert(summary);
   }
   
// AI Functions (connect to backend ML API)
async function summarizeNote() {
  if (!currentNote) return alert('No note selected');
  const resultDiv = document.getElementById('aiResult');
  resultDiv.style.display = 'block';
  resultDiv.innerHTML = '<p>Loading summary...</p>';

  try {
    const response = await fetch('http://localhost:5000/summarize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: currentNote.content })
    });
    const summary = await response.text();
    resultDiv.innerHTML = `<p><strong>🤖 AI Summary:</strong></p><p>${summary}</p>`;
  } catch (error) {
    resultDiv.innerHTML = '<p>Error generating summary. Check backend.</p>';
  }
}

async function generateQuiz() {
  if (!currentNote) return alert('No note selected');
  const resultDiv = document.getElementById('aiResult');
  resultDiv.style.display = 'block';
  resultDiv.innerHTML = '<p>Loading quiz...</p>';

  try {
    const response = await fetch('http://localhost:5000/generate-quiz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: currentNote.content })
    });
    const quiz = await response.json();
    if (quiz.error) {
      resultDiv.innerHTML = `<p>${quiz.error}</p>`;
    } else {
      resultDiv.innerHTML = `<p><strong>🎯 AI-Generated Quiz:</strong></p>` +
        quiz.map(q => `<p><strong>${q.question}</strong><br>Options: ${q.options.join(', ')}<br>Answer: ${q.answer}</p>`).join('');
    }
  } catch (error) {
    resultDiv.innerHTML = '<p>Error generating quiz. Check backend.</p>';
  }
}
async function generateQuiz() {
  const text = "HTML5 semantic elements provide meaning and structure to web content.";
  const res = await fetch("http://localhost:5000/generate-quiz", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  const data = await res.json();
  console.log(data);
}
// Existing code...

// Handle auth (login/register)
async function handleAuth(e, type) {
  e.preventDefault();
  const endpoint = type === 'login' ? '/auth/login' : '/auth/register';
  const data = type === 'login' ? {
    email: document.getElementById('loginEmail').value,
    password: document.getElementById('loginPassword').value
  } : {
    name: document.getElementById('registerName').value,
    email: document.getElementById('registerEmail').value,
    password: document.getElementById('registerPassword').value
  };

  try {
    const response = await fetch(`http://localhost:5000${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    if (response.ok) {
      if (type === 'login') {
        localStorage.setItem('token', result.token);  // Store JWT
        localStorage.setItem('user', JSON.stringify(result.user));
        alert('Login successful!');
        closeModal('login');
        // Optionally, update UI (e.g., show user name)
      } else {
        alert('Registration successful! Please login.');
        switchToLogin();
      }
    } else {
      alert(result.error);
    }
  } catch (error) {
    alert('Error connecting to server');
  }
}

// Switch between login and register
function switchToRegister() {
  document.getElementById('modalTitle').textContent = 'Register';
  document.getElementById('loginForm').style.display = 'none';
  document.getElementById('registerForm').style.display = 'block';
}

function switchToLogin() {
  document.getElementById('modalTitle').textContent = 'Login';
  document.getElementById('registerForm').style.display = 'none';
  document.getElementById('loginForm').style.display = 'block';
}

// Existing code...
