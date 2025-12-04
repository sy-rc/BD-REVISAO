  // Dados para os flashcards
        const flashcards = [
            {
                question: "Qual é a cláusula SQL mais adequada para garantir que um campo de uma tabela só aceite valores que existam previamente em outra tabela?",
                answer: "FOREIGN KEY (Chave estrangeira). Ela estabelece um relacionamento entre tabelas e garante a integridade referencial."
            },
            {
                question: "Para otimizar uma consulta que filtra por categoria e faixa de preço, qual tipo de índice é mais eficiente?",
                answer: "Índice composto nas colunas categoria e preço. Isso permite que o MySQL use o índice para ambos os filtros na consulta."
            },
            {
                question: "Qual forma normal elimina dependências transitivas?",
                answer: "Terceira Forma Normal (3FN). Ela requer que todos os atributos não-chave dependam apenas da chave primária, e não de outros atributos não-chave."
            },
            {
                question: "Qual modelo de dados é mais apropriado para representar graficamente entidades, atributos e relacionamentos?",
                answer: "Modelo Entidade-Relacionamento (MER). É um modelo conceitual que representa visualmente a estrutura de dados sem preocupação com implementação."
            },
            {
                question: "Em um relacionamento 1:N, onde a chave estrangeira deve ser implementada?",
                answer: "Na tabela do lado N (muitos) do relacionamento. Exemplo: Na tabela 'Pedidos' que se relaciona com 'Clientes' (1 cliente tem N pedidos)."
            },
            {
                question: "Qual comando SQL é usado para criar um índice composto?",
                answer: "CREATE INDEX idx_nome ON tabela(coluna1, coluna2);"
            },
            {
                question: "O que é uma entidade fraca?",
                answer: "Uma entidade que depende da existência de outra entidade (entidade forte) para ter significado. Sua chave primária inclui parte da chave da entidade forte."
            },
            {
                question: "Qual a diferença entre DDL e DML?",
                answer: "DDL (Data Definition Language) define a estrutura do banco (CREATE, ALTER, DROP). DML (Data Manipulation Language) manipula dados (INSERT, UPDATE, DELETE)."
            },
            {
                question: "Para que serve a cláusula GROUP BY?",
                answer: "Agrupa linhas que têm os mesmos valores em colunas especificadas, permitindo usar funções de agregação como COUNT, SUM, AVG para cada grupo."
            },
            {
                question: "O que é cardinalidade em um relacionamento?",
                answer: "Indica o número máximo de instâncias de uma entidade que podem se associar a instâncias de outra entidade. Pode ser 1:1, 1:N ou N:N."
            }
        ];

        // Variáveis globais para controle dos flashcards
        let currentCardIndex = 0;
        let isShuffled = false;
        let flashcardOrder = Array.from({length: flashcards.length}, (_, i) => i);

        // Elementos DOM
        const questionElement = document.getElementById('question');
        const answerElement = document.getElementById('answer');
        const flashcardElement = document.getElementById('flashcard');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const flipBtn = document.getElementById('flip-btn');
        const shuffleBtn = document.getElementById('shuffle-btn');
        const resetBtn = document.getElementById('reset-btn');
        const currentCardElement = document.getElementById('current-card');
        const totalCardsElement = document.getElementById('total-cards');
        const progressBar = document.getElementById('progress-bar');
        const flashcardList = document.getElementById('flashcard-list');
        const shareBtn = document.getElementById('share-btn');
        const printBtn = document.getElementById('print-btn');

        // Inicialização
        document.addEventListener('DOMContentLoaded', function() {
            totalCardsElement.textContent = flashcards.length;
            updateFlashcard();
            generateFlashcardList();
            setupNavigation();
            
            // Compartilhar
            shareBtn.addEventListener('click', function() {
                if (navigator.share) {
                    navigator.share({
                        title: 'Revisão de Banco de Dados',
                        text: 'Confira este site completo para revisão de Banco de Dados!',
                        url: window.location.href
                    });
                } else {
                    alert('Compartilhe o link: ' + window.location.href);
                }
            });
            
            // Imprimir
            printBtn.addEventListener('click', function() {
                window.print();
            });
        });

        // Atualizar o flashcard atual
        function updateFlashcard() {
            const cardIndex = flashcardOrder[currentCardIndex];
            questionElement.textContent = flashcards[cardIndex].question;
            answerElement.textContent = flashcards[cardIndex].answer;
            currentCardElement.textContent = currentCardIndex + 1;
            progressBar.style.width = ((currentCardIndex + 1) / flashcards.length * 100) + '%';
            
            // Garantir que o cartão esteja com a frente visível
            flashcardElement.classList.remove('flipped');
            
            // Atualizar estado dos botões
            prevBtn.disabled = currentCardIndex === 0;
            nextBtn.disabled = currentCardIndex === flashcards.length - 1;
            
            // Atualizar destaque na lista
            updateFlashcardListHighlight();
        }

        // Gerar lista de flashcards
        function generateFlashcardList() {
            flashcardList.innerHTML = '';
            
            flashcards.forEach((card, index) => {
                const col = document.createElement('div');
                col.className = 'col-md-6 col-lg-4 mb-3';
                
                const cardElement = document.createElement('div');
                cardElement.className = 'concept-card p-3 flashcard-item';
                cardElement.dataset.index = index;
                
                cardElement.innerHTML = `
                    <h6>Flashcard ${index + 1}</h6>
                    <p class="small">${card.question.substring(0, 80)}...</p>
                    <button class="btn btn-sm btn-outline-primary view-flashcard" data-index="${index}">Ver</button>
                `;
                
                col.appendChild(cardElement);
                flashcardList.appendChild(col);
            });
            
            // Adicionar eventos aos botões "Ver"
            document.querySelectorAll('.view-flashcard').forEach(button => {
                button.addEventListener('click', function() {
                    const index = parseInt(this.dataset.index);
                    // Encontrar a posição deste card na ordem atual
                    currentCardIndex = flashcardOrder.indexOf(index);
                    updateFlashcard();
                    
                    // Navegar para a seção de flashcards se não estiver nela
                    document.querySelector('a[data-page="flashcards"]').click();
                });
            });
        }

        // Atualizar destaque na lista de flashcards
        function updateFlashcardListHighlight() {
            document.querySelectorAll('.flashcard-item').forEach((item, index) => {
                if (flashcardOrder[currentCardIndex] === index) {
                    item.style.borderLeft = '4px solid var(--accent-color)';
                    item.style.backgroundColor = 'rgba(26, 188, 156, 0.1)';
                } else {
                    item.style.borderLeft = '4px solid #ddd';
                    item.style.backgroundColor = '';
                }
            });
        }

        // Configurar navegação
        function setupNavigation() {
            // Virar o cartão
            flipBtn.addEventListener('click', function() {
                flashcardElement.classList.toggle('flipped');
            });
            
            // Cartão clicável
            flashcardElement.addEventListener('click', function() {
                this.classList.toggle('flipped');
            });
            
            // Botões anterior e próximo
            prevBtn.addEventListener('click', function() {
                if (currentCardIndex > 0) {
                    currentCardIndex--;
                    updateFlashcard();
                }
            });
            
            nextBtn.addEventListener('click', function() {
                if (currentCardIndex < flashcards.length - 1) {
                    currentCardIndex++;
                    updateFlashcard();
                }
            });
            
            // Embaralhar
            shuffleBtn.addEventListener('click', function() {
                isShuffled = true;
                // Embaralhar a ordem
                for (let i = flashcardOrder.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [flashcardOrder[i], flashcardOrder[j]] = [flashcardOrder[j], flashcardOrder[i]];
                }
                currentCardIndex = 0;
                updateFlashcard();
                shuffleBtn.disabled = true;
                resetBtn.disabled = false;
            });
            
            // Reiniciar
            resetBtn.addEventListener('click', function() {
                isShuffled = false;
                flashcardOrder = Array.from({length: flashcards.length}, (_, i) => i);
                currentCardIndex = 0;
                updateFlashcard();
                shuffleBtn.disabled = false;
                resetBtn.disabled = true;
            });
            
            // Navegação por teclado
            document.addEventListener('keydown', function(e) {
                if (e.key === 'ArrowLeft') {
                    prevBtn.click();
                } else if (e.key === 'ArrowRight') {
                    nextBtn.click();
                } else if (e.key === ' ' || e.key === 'Enter') {
                    flipBtn.click();
                    e.preventDefault();
                }
            });
        }

        // Navegação entre páginas
        document.querySelectorAll('.nav-link, a[data-page]').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Atualizar navegação ativa
                document.querySelectorAll('.nav-link').forEach(nav => {
                    nav.classList.remove('active-nav');
                });
                
                if (this.classList.contains('nav-link')) {
                    this.classList.add('active-nav');
                }
                
                // Mostrar a página selecionada
                const pageId = this.getAttribute('data-page');
                document.querySelectorAll('.page-section').forEach(section => {
                    section.classList.remove('active');
                });
                document.getElementById(pageId).classList.add('active');
                
                // Rolar para o topo
                window.scrollTo(0, 0);
            });
        });