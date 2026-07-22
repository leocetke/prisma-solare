document.addEventListener('DOMContentLoaded', () => {
    
    // --- STICKY HEADER ---
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- CALCULADORA DE ECONOMIA SOLAR ---
    const billSlider = document.getElementById('bill-slider');
    const billValueDisplay = document.getElementById('bill-value');
    const savingsValueDisplay = document.getElementById('savings-value');
    const paybackValueDisplay = document.getElementById('payback-value');
    const calcCta = document.getElementById('calc-cta');

    const updateCalculator = () => {
        const bill = parseFloat(billSlider.value);
        
        // Formata valor da conta para exibição em Real (BRL)
        billValueDisplay.textContent = `R$ ${bill.toLocaleString('pt-BR')}`;
        
        // Economia estimada é de até 95% da conta
        const monthlySavings = bill * 0.95;
        const annualSavings = monthlySavings * 12;
        
        savingsValueDisplay.textContent = `R$ ${Math.round(monthlySavings).toLocaleString('pt-BR')}`;
        
        // Estimativa aproximada de payback (retorno do investimento em anos)
        // Sistemas residenciais em Mossoró se pagam em média em 3.2 a 4.2 anos dependendo do consumo
        let paybackYears = 3.5;
        if (bill < 500) {
            paybackYears = 4.2; // sistemas menores demoram um pouco mais para pagar
        } else if (bill > 1500) {
            paybackYears = 3.0; // sistemas maiores diluem custo fixo e pagam mais rápido
        }
        
        paybackValueDisplay.textContent = `~${paybackYears.toFixed(1).replace('.', ',')} Anos`;
        
        // Atualização dinâmica do link do WhatsApp com os dados reais simulados
        const whatsappNumber = '5584981393028';
        const msgText = `Olá Prisma Solare! Fiz a simulação de economia no site de vocês. Minha conta de luz atual é de R$ ${Math.round(bill)}, e vi que posso economizar cerca de R$ ${Math.round(monthlySavings)} por mês. Gostaria de receber um orçamento de sistema solar para alcançar essa economia!`;
        const encodedMsg = encodeURIComponent(msgText);
        
        calcCta.href = `https://wa.me/${whatsappNumber}?text=${encodedMsg}`;
    };

    if (billSlider) {
        billSlider.addEventListener('input', updateCalculator);
        // Executa uma vez no início para setar os valores default
        updateCalculator();
    }

    // --- FAQ ACCORDION ---
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Fecha todos os outros itens antes
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            });
            
            // Toggle do item atual
            if (!isActive) {
                item.classList.add('active');
                // Ajusta dinamicamente a altura máxima com base no scrollheight para efeitos suaves
                answer.style.maxHeight = answer.scrollHeight + "px";
            } else {
                item.classList.remove('active');
                answer.style.maxHeight = null;
            }
        });
    });

    // --- RASTREAMENTO DE LEADS NAS CTAS ---
    // Adiciona links personalizados em todos os CTAs estáticos do site
    const whatsappNumber = '5584981393028';
    
    const ctas = {
        'cta-hero': 'Olá Prisma Solare! Gostaria de fazer uma simulação de economia de energia solar para a minha casa/empresa.',
        'cta-instalacao': 'Olá Prisma Solare! Gostaria de um orçamento detalhado para a venda e instalação de painéis solares.',
        'cta-limpeza': 'Olá Prisma Solare! Quero agendar a limpeza profissional das minhas placas solares para melhorar a eficiência da geração de energia.',
        'cta-manutencao': 'Olá Prisma Solare! Preciso agendar uma manutenção/revisão técnica no meu sistema solar que está com problemas.',
        'cta-obras': 'Olá Prisma Solare! Vi o portfólio de vocês de obras realizadas e gostaria de solicitar um orçamento para o meu telhado.',
        'cta-footer': 'Olá Prisma Solare! Vi o site de vocês e gostaria de falar com um especialista sobre energia solar.'
    };

    Object.keys(ctas).forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(ctas[id])}`;
        }
    });
});
