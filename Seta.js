const btnSubmit = document.querySelector('.btn-submit');
const form = document.querySelector('.login-form');
const container = document.querySelector('.main-container');
const messageDisplay = document.getElementById('message-display');

if (btnSubmit && form) {
    btnSubmit.addEventListener('click', (e) => {
        e.preventDefault();

        const inputs = Array.from(form.querySelectorAll('input'));
        const textoBotao = btnSubmit.innerText.trim().toLowerCase();
        
        container.classList.remove('shake-animation');
        messageDisplay.innerText = "";
        inputs.forEach(input => input.style.border = "1px solid rgba(255, 255, 255, 0.1)");

        if (textoBotao.includes('cadastrar')) {
            const emailInput = inputs.find(i => i.placeholder.toLowerCase().includes('email'));
            const senhaInput = inputs.find(i => i.placeholder.toLowerCase().includes('***'));

            const emailValue = emailInput ? emailInput.value.trim() : "";
            const senhaValue = senhaInput ? senhaInput.value.trim() : "";

            if (emailValue === "" || senhaValue === "") {
                triggerError("⚠️ Preencha os campos obrigatórios!");
                return;
            }

            localStorage.setItem('userDB_email', emailValue);
            localStorage.setItem('userDB_pass', senhaValue);

            messageDisplay.innerText = "🎉 Cadastrado com sucesso!";
            messageDisplay.style.color = "#00d2ff";
            
            setTimeout(() => { window.location.href = 'Cad.html'; }, 1300);
        } 
    
        else if (textoBotao.includes('entrar')) {
            const emailDigitado = inputs[0].value.trim();
            const senhaDigitada = inputs[1].value.trim();
            
            const emailSalvo = localStorage.getItem('userDB_email');
            const senhaSalva = localStorage.getItem('userDB_pass');

            if (emailDigitado === emailSalvo && senhaDigitada === senhaSalva && emailSalvo !== null) {
                messageDisplay.innerText = "✅ Você entrou!";
                messageDisplay.style.color = "#00d2ff";
                inputs.forEach(input => input.style.border = "1px solid #00d2ff");
            } else {
                triggerError("❌ Dados incorretos!");
                inputs.forEach(input => input.style.border = "1px solid #ff4b2b");
            }
        }

        function triggerError(msg) {
            messageDisplay.innerText = msg;
            messageDisplay.style.color = "#ff4b2b";
            void container.offsetWidth; 
            container.classList.add('shake-animation');
        }
    });
}