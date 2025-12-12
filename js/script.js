// ==========================================
// CONFIGURAÇÃO DE CORES E TEMAS
// ==========================================

const colors = {
    primary: '#2563eb',
    secondary: '#7c3aed',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    gray: '#94a3b8',
    lightGray: '#e2e8f0'
};

const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
        legend: {
            display: true,
            position: 'bottom',
            labels: {
                padding: 15,
                font: {
                    size: 12,
                    family: 'Inter'
                }
            }
        },
        tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 12,
            titleFont: {
                size: 14,
                weight: 'bold'
            },
            bodyFont: {
                size: 13
            },
            cornerRadius: 8
        }
    }
};

// ==========================================
// DADOS DOS BAIRROS
// ==========================================

const praiaBonita = {
    totalRegistros: 130,
    comMatch: 92,
    inconsistencias: 14,
    taxaConsistencia: 84.8,
    taxaErro: 15.2,
    kalana: {
        P: 92,
        T: 38
    },
    planurbi: {
        P: 107,
        T: 4
    },
    padraoInconsistencia: {
        'P → T': 3,
        'T → P': 11
    }
};

const arquipelagoSol = {
    totalRegistros: 504,
    comMatch: 388,
    inconsistencias: 89,
    taxaConsistencia: 77.1,
    taxaErro: 22.9,
    kalana: {
        P: 482,
        T: 0
    },
    planurbi: {
        P: 339,
        T: 97,
        Ruinas: 2
    },
    padraoInconsistencia: {
        'P → T': 87,
        'P → Ruínas': 2
    }
};

// ==========================================
// GRÁFICOS DOS CARDS PRINCIPAIS
// ==========================================

// Gráfico Praia Bonita - Card Principal
function createPraiaBonita Chart() {
    const ctx = document.getElementById('praiaBonita-chart').getContext('2d');
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Consistente', 'Inconsistente'],
            datasets: [{
                data: [78, 14],
                backgroundColor: [colors.success, colors.warning],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            ...chartOptions,
            cutout: '70%',
            plugins: {
                ...chartOptions.plugins,
                legend: {
                    display: true,
                    position: 'bottom'
                },
                tooltip: {
                    ...chartOptions.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// Gráfico Arquipélago do Sol - Card Principal
function createArquipelagoChart() {
    const ctx = document.getElementById('arquipelago-chart').getContext('2d');
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Consistente', 'Inconsistente'],
            datasets: [{
                data: [299, 89],
                backgroundColor: [colors.success, colors.warning],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            ...chartOptions,
            cutout: '70%',
            plugins: {
                ...chartOptions.plugins,
                legend: {
                    display: true,
                    position: 'bottom'
                },
                tooltip: {
                    ...chartOptions.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// ==========================================
// GRÁFICO COMPARATIVO GERAL
// ==========================================

function createComparisonChart() {
    const ctx = document.getElementById('comparison-chart').getContext('2d');
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Praia Bonita', 'Arquipélago do Sol'],
            datasets: [
                {
                    label: 'Taxa de Consistência (%)',
                    data: [84.8, 77.1],
                    backgroundColor: colors.success,
                    borderRadius: 8,
                    barThickness: 60
                },
                {
                    label: 'Taxa de Erro (%)',
                    data: [15.2, 22.9],
                    backgroundColor: colors.warning,
                    borderRadius: 8,
                    barThickness: 60
                }
            ]
        },
        options: {
            ...chartOptions,
            indexAxis: 'y',
            scales: {
                x: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    },
                    grid: {
                        color: colors.lightGray
                    }
                },
                y: {
                    grid: {
                        display: false
                    }
                }
            },
            plugins: {
                ...chartOptions.plugins,
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    ...chartOptions.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.x + '%';
                        }
                    }
                }
            }
        }
    });
}

// ==========================================
// GRÁFICOS DE DISTRIBUIÇÃO - PRAIA BONITA
// ==========================================

function createPBKalanaChart() {
    const ctx = document.getElementById('pb-kalana-chart').getContext('2d');
    
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['P (Predial)', 'T (Territorial)'],
            datasets: [{
                data: [92, 38],
                backgroundColor: [colors.primary, colors.secondary],
                borderWidth: 3,
                borderColor: '#ffffff',
                hoverOffset: 15
            }]
        },
        options: {
            ...chartOptions,
            plugins: {
                ...chartOptions.plugins,
                legend: {
                    display: true,
                    position: 'bottom'
                },
                tooltip: {
                    ...chartOptions.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

function createPBPlanurbiChart() {
    const ctx = document.getElementById('pb-planurbi-chart').getContext('2d');
    
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['P (Predial)', 'T (Territorial)'],
            datasets: [{
                data: [107, 4],
                backgroundColor: [colors.primary, colors.secondary],
                borderWidth: 3,
                borderColor: '#ffffff',
                hoverOffset: 15
            }]
        },
        options: {
            ...chartOptions,
            plugins: {
                ...chartOptions.plugins,
                legend: {
                    display: true,
                    position: 'bottom'
                },
                tooltip: {
                    ...chartOptions.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// ==========================================
// GRÁFICOS DE DISTRIBUIÇÃO - ARQUIPÉLAGO
// ==========================================

function createArqKalanaChart() {
    const ctx = document.getElementById('arq-kalana-chart').getContext('2d');
    
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['P (Predial)'],
            datasets: [{
                data: [482],
                backgroundColor: [colors.primary],
                borderWidth: 3,
                borderColor: '#ffffff',
                hoverOffset: 15
            }]
        },
        options: {
            ...chartOptions,
            plugins: {
                ...chartOptions.plugins,
                legend: {
                    display: true,
                    position: 'bottom'
                },
                tooltip: {
                    ...chartOptions.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + ' (100%)';
                        }
                    }
                }
            }
        }
    });
}

function createArqPlanurbiChart() {
    const ctx = document.getElementById('arq-planurbi-chart').getContext('2d');
    
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['P (Predial)', 'T (Territorial)', 'Ruínas'],
            datasets: [{
                data: [339, 97, 2],
                backgroundColor: [colors.primary, colors.secondary, colors.danger],
                borderWidth: 3,
                borderColor: '#ffffff',
                hoverOffset: 15
            }]
        },
        options: {
            ...chartOptions,
            plugins: {
                ...chartOptions.plugins,
                legend: {
                    display: true,
                    position: 'bottom'
                },
                tooltip: {
                    ...chartOptions.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// ==========================================
// FUNÇÃO PARA TROCAR TABS
// ==========================================

function showTab(tabName) {
    // Esconder todos os conteúdos
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => {
        content.classList.remove('active');
    });
    
    // Desativar todos os botões
    const buttons = document.querySelectorAll('.tab-button');
    buttons.forEach(button => {
        button.classList.remove('active');
    });
    
    // Ativar o conteúdo e botão selecionado
    const selectedContent = document.getElementById(tabName);
    if (selectedContent) {
        selectedContent.classList.add('active');
    }
    
    // Ativar o botão correspondente
    const selectedButton = Array.from(buttons).find(btn => 
        btn.textContent.toLowerCase().includes(tabName.replace('-', ' '))
    );
    if (selectedButton) {
        selectedButton.classList.add('active');
    }
}

// ==========================================
// ANIMAÇÕES DE SCROLL
// ==========================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Elementos para animar
    const animatedElements = document.querySelectorAll(`
        .neighborhood-card,
        .insight-card,
        .detail-card,
        .problem-card,
        .rank-card,
        .conclusion-card,
        .step-card
    `);
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ==========================================
// CONTADOR ANIMADO
// ==========================================

function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (element.textContent.includes('%')) {
            element.textContent = current.toFixed(1) + '%';
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ==========================================
// INICIALIZAÇÃO DOS CONTADORES
// ==========================================

function initCounters() {
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                const text = entry.target.textContent;
                const number = parseFloat(text.replace(/[^\d.]/g, ''));
                
                if (!isNaN(number)) {
                    entry.target.dataset.animated = 'true';
                    animateCounter(entry.target, number);
                }
            }
        });
    }, observerOptions);
    
    // Observar números principais
    const numbers = document.querySelectorAll(`
        .hero-stat .number,
        .percentage,
        .rank-score
    `);
    
    numbers.forEach(num => observer.observe(num));
}

// ==========================================
// SMOOTH SCROLL
// ==========================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ==========================================
// ANIMAÇÃO DA BARRA DE PROGRESSO
// ==========================================

function animateProgressBar() {
    const progressBar = document.querySelector('.progress-fill');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                entry.target.dataset.animated = 'true';
                
                // Animar de 0 até o valor final
                let width = 0;
                const target = 78.5;
                const increment = target / 50;
                
                const timer = setInterval(() => {
                    width += increment;
                    if (width >= target) {
                        width = target;
                        clearInterval(timer);
                    }
                    entry.target.style.width = width + '%';
                }, 30);
            }
        });
    }, { threshold: 0.5 });
    
    if (progressBar) {
        progressBar.style.width = '0%';
        observer.observe(progressBar);
    }
}

// ==========================================
// TOOLTIP CUSTOMIZADO
// ==========================================

function initTooltips() {
    const elementsWithTooltip = document.querySelectorAll('[data-tooltip]');
    
    elementsWithTooltip.forEach(element => {
        element.addEventListener('mouseenter', function(e) {
            const tooltip = document.createElement('div');
            tooltip.className = 'custom-tooltip';
            tooltip.textContent = this.dataset.tooltip;
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
            
            setTimeout(() => tooltip.classList.add('visible'), 10);
        });
        
        element.addEventListener('mouseleave', function() {
            const tooltip = document.querySelector('.custom-tooltip');
            if (tooltip) {
                tooltip.classList.remove('visible');
                setTimeout(() => tooltip.remove(), 200);
            }
        });
    });
}

// ==========================================
// INICIALIZAÇÃO QUANDO DOM ESTIVER PRONTO
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    // Criar todos os gráficos
    createPraiaBonita Chart();
    createArquipelagoChart();
    createComparisonChart();
    createPBKalanaChart();
    createPBPlanurbiChart();
    createArqKalanaChart();
    createArqPlanurbiChart();
    
    // Inicializar funcionalidades
    initScrollAnimations();
    initCounters();
    initSmoothScroll();
    animateProgressBar();
    initTooltips();
    
    // Log de inicialização
    console.log('✅ Landing Page de Auditoria Inicializada');
    console.log('📊 Dados carregados:');
    console.log('   - Praia Bonita: ' + praiaBonita.totalRegistros + ' registros');
    console.log('   - Arquipélago do Sol: ' + arquipelagoSol.totalRegistros + ' registros');
    console.log('   - Taxa média de consistência: 78.5%');
});

// ==========================================
// RESPONSIVE MENU (para futuras expansões)
// ==========================================

function initMobileMenu() {
    const menuButton = document.querySelector('.mobile-menu-button');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            menuButton.classList.toggle('active');
        });
    }
}

// ==========================================
// EXPORTAR DADOS (para futuras expansões)
// ==========================================

function exportData(format = 'json') {
    const data = {
        dataAuditoria: '2025-12-12',
        bairros: {
            praiaBonita: praiaBonita,
            arquipelagoSol: arquipelagoSol
        },
        resumo: {
            totalRegistros: praiaBonita.totalRegistros + arquipelagoSol.totalRegistros,
            taxaMediaConsistencia: 78.5,
            totalInconsistencias: praiaBonita.inconsistencias + arquipelagoSol.inconsistencias
        }
    };
    
    if (format === 'json') {
        const dataStr = JSON.stringify(data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'auditoria_dados.json';
        link.click();
    }
}

// Disponibilizar função globalmente
window.showTab = showTab;
window.exportData = exportData;