// Dados simulados
const mockData = {
    users: [
        {
            id: 1,
            name: "Ana Silva",
            email: "ana@email.com",
            password: "123456",
            type: "student",
            photo: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
        },
        {
            id: 2,
            name: "Carlos Santos",
            email: "carlos@email.com",
            password: "123456",
            type: "mentor",
            photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
            bio: "Desenvolvedor sênior com 10 anos de experiência em JavaScript, React e Node.js. Apaixonado por ensinar e compartilhar conhecimento.",
            areas: ["JavaScript", "React", "Node.js", "Full Stack"],
            availability: "Segunda a Sexta, 9h às 18h"
        }
    ],
    mentors: [
        {
            id: 2,
            name: "Carlos Santos",
            photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
            bio: "Desenvolvedor sênior com 10 anos de experiência em JavaScript, React e Node.js. Apaixonado por ensinar e compartilhar conhecimento.",
            areas: ["JavaScript", "React", "Node.js", "Full Stack"],
            availability: "Segunda a Sexta, 9h às 18h"
        },
        {
            id: 3,
            name: "Maria Oliveira",
            photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
            bio: "Designer UX/UI com especialização em design thinking e prototipagem. Experiência em startups e grandes empresas.",
            areas: ["UX Design", "UI Design", "Figma", "Design Thinking"],
            availability: "Terça a Quinta, 14h às 20h"
        },
        {
            id: 4,
            name: "João Pereira",
            photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
            bio: "Especialista em Python e Machine Learning. PhD em Ciência da Computação e pesquisador em IA.",
            areas: ["Python", "Machine Learning", "Data Science", "IA"],
            availability: "Segunda a Quarta, 10h às 16h"
        },
        {
            id: 5,
            name: "Fernanda Costa",
            photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
            bio: "Consultora de negócios e especialista em marketing digital. Mais de 8 anos ajudando empresas a crescer.",
            areas: ["Marketing Digital", "Negócios", "Estratégia", "Vendas"],
            availability: "Segunda a Sexta, 8h às 17h"
        }
    ],
    groups: [
        {
            id: 1,
            name: "Grupo de Estudo JavaScript",
            description: "Grupo focado em aprender JavaScript moderno e frameworks.",
            subject: "JavaScript",
            maxMembers: 10,
            currentMembers: 5,
            creator: "Ana Silva",
            members: ["Ana Silva", "Pedro Santos", "Julia Costa", "Lucas Lima", "Mariana Silva"]
        },
        {
            id: 2,
            name: "Design Thinking",
            description: "Estudando metodologias de design thinking e UX.",
            subject: "Design",
            maxMembers: 8,
            currentMembers: 6,
            creator: "Maria Oliveira",
            members: ["Maria Oliveira", "Ana Silva", "Carlos Santos", "Fernanda Costa", "João Pereira", "Lucas Lima"]
        }
    ],
    materials: [
        {
            id: 1,
            title: "Guia Completo de JavaScript ES6+",
            description: "Documentação completa sobre as principais funcionalidades do JavaScript moderno.",
            category: "programming",
            uploader: "Carlos Santos",
            uploadDate: "2024-01-15",
            fileName: "javascript-es6-guide.pdf",
            fileSize: "2.5 MB"
        },
        {
            id: 2,
            title: "Fundamentos de UX Design",
            description: "Introdução aos conceitos básicos de experiência do usuário.",
            category: "design",
            uploader: "Maria Oliveira",
            uploadDate: "2024-01-10",
            fileName: "ux-fundamentals.pdf",
            fileSize: "1.8 MB"
        },
        {
            id: 3,
            title: "Python para Iniciantes",
            description: "Material didático para aprender Python do zero.",
            category: "programming",
            uploader: "João Pereira",
            uploadDate: "2024-01-08",
            fileName: "python-basics.pdf",
            fileSize: "3.2 MB"
        }
    ],
    sessions: []
};

// Estado da aplicação
let currentUser = null;
let currentSection = 'auth';

// Elementos DOM
const elements = {
    navMenu: document.getElementById('navMenu'),
    navToggle: document.getElementById('navToggle'),
    navLinks: document.querySelectorAll('.nav-link'),
    logoutBtn: document.getElementById('logoutBtn'),
    
    // Auth
    authSection: document.getElementById('auth'),
    authTabs: document.querySelectorAll('.tab-btn'),
    loginForm: document.getElementById('loginForm'),
    registerForm: document.getElementById('registerForm'),
    loginFormElement: document.getElementById('loginFormElement'),
    registerFormElement: document.getElementById('registerFormElement'),
    
    // Sections
    sections: document.querySelectorAll('.section'),
    
    // Home
    totalMentors: document.getElementById('totalMentors'),
    totalStudents: document.getElementById('totalStudents'),
    totalMaterials: document.getElementById('totalMaterials'),
    
    // Mentors
    mentorSearch: document.getElementById('mentorSearch'),
    mentorsGrid: document.getElementById('mentorsGrid'),
    
    // Modals
    mentorModal: document.getElementById('mentorModal'),
    scheduleModal: document.getElementById('scheduleModal'),
    createGroupModal: document.getElementById('createGroupModal'),
    uploadModal: document.getElementById('uploadModal'),
    
    // Groups
    groupsGrid: document.getElementById('groupsGrid'),
    createGroupBtn: document.getElementById('createGroupBtn'),
    createGroupForm: document.getElementById('createGroupForm'),
    
    // Materials
    materialsGrid: document.getElementById('materialsGrid'),
    uploadMaterialBtn: document.getElementById('uploadMaterialBtn'),
    uploadForm: document.getElementById('uploadForm'),
    
    // Profile
    profilePhoto: document.getElementById('profilePhoto'),
    profileName: document.getElementById('profileName'),
    profileEmail: document.getElementById('profileEmail'),
    profileType: document.getElementById('profileType'),
    profileTabs: document.querySelectorAll('#profile .tab-btn'),
    sessionsList: document.getElementById('sessionsList'),
    myGroupsList: document.getElementById('myGroupsList'),
    myMaterialsList: document.getElementById('myMaterialsList'),
    
    // Notification
    notification: document.getElementById('notification'),
    notificationText: document.getElementById('notificationText'),
    notificationClose: document.getElementById('notificationClose')
};

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Event listeners para navegação
    elements.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            showSection(section);
        });
    });

    // Event listener para toggle do menu mobile
    elements.navToggle.addEventListener('click', toggleMobileMenu);

    // Event listeners para logout
    elements.logoutBtn.addEventListener('click', logout);

    // Event listeners para tabs de autenticação
    elements.authTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            switchAuthTab(tab.getAttribute('data-tab'));
        });
    });

    // Event listeners para formulários
    elements.loginFormElement.addEventListener('submit', handleLogin);
    elements.registerFormElement.addEventListener('submit', handleRegister);

    // Event listeners para busca de mentores
    elements.mentorSearch.addEventListener('input', filterMentors);

    // Event listeners para modais
    setupModalListeners();

    // Event listeners para grupos
    elements.createGroupBtn.addEventListener('click', () => showModal('createGroupModal'));
    elements.createGroupForm.addEventListener('submit', handleCreateGroup);

    // Event listeners para materiais
    elements.uploadMaterialBtn.addEventListener('click', () => showModal('uploadModal'));
    elements.uploadForm.addEventListener('submit', handleUploadMaterial);

    // Event listeners para agendamento
    document.getElementById('scheduleBtn').addEventListener('click', () => showModal('scheduleModal'));
    document.getElementById('scheduleForm').addEventListener('submit', handleScheduleSession);

    // Event listeners para tabs do perfil
    elements.profileTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            switchProfileTab(tab.getAttribute('data-tab'));
        });
    });

    // Event listener para notificação
    elements.notificationClose.addEventListener('click', hideNotification);

    // Carregar dados iniciais
    loadInitialData();
}

// Funções de navegação
function showSection(sectionName) {
    // Esconder todas as seções
    elements.sections.forEach(section => {
        section.classList.remove('active');
    });

    // Mostrar seção selecionada
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionName;
    }

    // Atualizar navegação ativa
    elements.navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionName) {
            link.classList.add('active');
        }
    });

    // Carregar dados específicos da seção
    switch(sectionName) {
        case 'home':
            loadHomeData();
            break;
        case 'mentors':
            loadMentors();
            break;
        case 'groups':
            loadGroups();
            break;
        case 'materials':
            loadMaterials();
            break;
        case 'profile':
            loadProfile();
            break;
    }
}

function toggleMobileMenu() {
    elements.navMenu.classList.toggle('active');
    elements.navToggle.classList.toggle('active');
}

// Funções de autenticação
function switchAuthTab(tab) {
    elements.authTabs.forEach(t => t.classList.remove('active'));
    elements.authTabs.forEach(t => {
        if (t.getAttribute('data-tab') === tab) {
            t.classList.add('active');
        }
    });

    elements.loginForm.classList.toggle('active', tab === 'login');
    elements.registerForm.classList.toggle('active', tab === 'register');
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const user = mockData.users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        showNotification('Login realizado com sucesso!', 'success');
        showSection('home');
        updateNavigation();
    } else {
        showNotification('Email ou senha incorretos!', 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const type = document.getElementById('userType').value;

    // Verificar se email já existe
    if (mockData.users.find(u => u.email === email)) {
        showNotification('Este email já está cadastrado!', 'error');
        return;
    }

    const newUser = {
        id: mockData.users.length + 1,
        name,
        email,
        password,
        type,
        photo: "https://via.placeholder.com/150"
    };

    mockData.users.push(newUser);
    
    // Se for mentor, adicionar aos mentores
    if (type === 'mentor') {
        const newMentor = {
            id: newUser.id,
            name,
            photo: newUser.photo,
            bio: "Mentor especializado em diversas áreas.",
            areas: ["Geral"],
            availability: "A definir"
        };
        mockData.mentors.push(newMentor);
    }

    showNotification('Cadastro realizado com sucesso!', 'success');
    switchAuthTab('login');
}

function logout() {
    currentUser = null;
    showSection('auth');
    updateNavigation();
    showNotification('Logout realizado com sucesso!', 'success');
}

function updateNavigation() {
    if (currentUser) {
        elements.logoutBtn.style.display = 'block';
        elements.navLinks.forEach(link => {
            link.style.display = 'block';
        });
    } else {
        elements.logoutBtn.style.display = 'none';
        elements.navLinks.forEach(link => {
            if (link.getAttribute('data-section') !== 'home') {
                link.style.display = 'none';
            }
        });
    }
}

// Funções de carregamento de dados
function loadInitialData() {
    updateNavigation();
    loadHomeData();
}

function loadHomeData() {
    elements.totalMentors.textContent = mockData.mentors.length;
    elements.totalStudents.textContent = mockData.users.filter(u => u.type === 'student').length;
    elements.totalMaterials.textContent = mockData.materials.length;
}

function loadMentors() {
    elements.mentorsGrid.innerHTML = '';
    
    mockData.mentors.forEach(mentor => {
        const mentorCard = createMentorCard(mentor);
        elements.mentorsGrid.appendChild(mentorCard);
    });
}

function createMentorCard(mentor) {
    const card = document.createElement('div');
    card.className = 'card mentor-card fade-in';
    card.innerHTML = `
        <div class="mentor-photo">
            <img src="${mentor.photo}" alt="${mentor.name}">
        </div>
        <h3 class="mentor-name">${mentor.name}</h3>
        <p class="mentor-area">${mentor.areas.join(', ')}</p>
        <p class="mentor-bio">${mentor.bio}</p>
    `;
    
    card.addEventListener('click', () => showMentorProfile(mentor));
    return card;
}

function showMentorProfile(mentor) {
    document.getElementById('modalMentorPhoto').src = mentor.photo;
    document.getElementById('modalMentorName').textContent = mentor.name;
    document.getElementById('modalMentorBio').textContent = mentor.bio;
    document.getElementById('modalMentorAvailability').textContent = mentor.availability;
    
    const areasContainer = document.getElementById('modalMentorAreas');
    areasContainer.innerHTML = '';
    mentor.areas.forEach(area => {
        const tag = document.createElement('span');
        tag.className = 'area-tag';
        tag.textContent = area;
        areasContainer.appendChild(tag);
    });
    
    showModal('mentorModal');
}

function filterMentors() {
    const searchTerm = elements.mentorSearch.value.toLowerCase();
    const mentorCards = elements.mentorsGrid.querySelectorAll('.mentor-card');
    
    mentorCards.forEach(card => {
        const name = card.querySelector('.mentor-name').textContent.toLowerCase();
        const areas = card.querySelector('.mentor-area').textContent.toLowerCase();
        
        if (name.includes(searchTerm) || areas.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function loadGroups() {
    elements.groupsGrid.innerHTML = '';
    
    mockData.groups.forEach(group => {
        const groupCard = createGroupCard(group);
        elements.groupsGrid.appendChild(groupCard);
    });
}

function createGroupCard(group) {
    const card = document.createElement('div');
    card.className = 'card group-card fade-in';
    card.innerHTML = `
        <h3>${group.name}</h3>
        <div class="group-meta">
            <span><i class="fas fa-book"></i> ${group.subject}</span>
            <span><i class="fas fa-users"></i> ${group.currentMembers}/${group.maxMembers}</span>
        </div>
        <p class="group-description">${group.description}</p>
        <p><strong>Criado por:</strong> ${group.creator}</p>
    `;
    return card;
}

function handleCreateGroup(e) {
    e.preventDefault();
    
    const name = document.getElementById('groupName').value;
    const description = document.getElementById('groupDescription').value;
    const subject = document.getElementById('groupSubject').value;
    const maxMembers = parseInt(document.getElementById('groupMaxMembers').value);
    
    const newGroup = {
        id: mockData.groups.length + 1,
        name,
        description,
        subject,
        maxMembers,
        currentMembers: 1,
        creator: currentUser.name,
        members: [currentUser.name]
    };
    
    mockData.groups.push(newGroup);
    hideModal('createGroupModal');
    loadGroups();
    showNotification('Grupo criado com sucesso!', 'success');
    
    // Limpar formulário
    elements.createGroupForm.reset();
}

function loadMaterials() {
    elements.materialsGrid.innerHTML = '';
    
    mockData.materials.forEach(material => {
        const materialCard = createMaterialCard(material);
        elements.materialsGrid.appendChild(materialCard);
    });
}

function createMaterialCard(material) {
    const card = document.createElement('div');
    card.className = 'card material-card fade-in';
    card.innerHTML = `
        <h3>${material.title}</h3>
        <div class="material-meta">
            <span><i class="fas fa-user"></i> ${material.uploader}</span>
            <span><i class="fas fa-calendar"></i> ${new Date(material.uploadDate).toLocaleDateString('pt-BR')}</span>
        </div>
        <p class="material-description">${material.description}</p>
        <div class="material-meta">
            <span><i class="fas fa-file"></i> ${material.fileName}</span>
            <span><i class="fas fa-weight"></i> ${material.fileSize}</span>
        </div>
        <button class="download-btn" onclick="downloadMaterial(${material.id})">
            <i class="fas fa-download"></i> Download
        </button>
    `;
    return card;
}

function handleUploadMaterial(e) {
    e.preventDefault();
    
    const title = document.getElementById('materialTitle').value;
    const description = document.getElementById('materialDescription').value;
    const category = document.getElementById('materialCategory').value;
    const file = document.getElementById('materialFile').files[0];
    
    if (!file) {
        showNotification('Por favor, selecione um arquivo!', 'error');
        return;
    }
    
    const newMaterial = {
        id: mockData.materials.length + 1,
        title,
        description,
        category,
        uploader: currentUser.name,
        uploadDate: new Date().toISOString().split('T')[0],
        fileName: file.name,
        fileSize: (file.size / 1024 / 1024).toFixed(1) + ' MB'
    };
    
    mockData.materials.push(newMaterial);
    hideModal('uploadModal');
    loadMaterials();
    showNotification('Material enviado com sucesso!', 'success');
    
    // Limpar formulário
    elements.uploadForm.reset();
}

function downloadMaterial(materialId) {
    const material = mockData.materials.find(m => m.id === materialId);
    if (material) {
        // Simular download
        showNotification(`Download de "${material.title}" iniciado!`, 'success');
    }
}

function handleScheduleSession(e) {
    e.preventDefault();
    
    const date = document.getElementById('scheduleDate').value;
    const time = document.getElementById('scheduleTime').value;
    const topic = document.getElementById('scheduleTopic').value;
    
    const session = {
        id: mockData.sessions.length + 1,
        mentorId: 2, // Carlos Santos
        mentorName: "Carlos Santos",
        studentId: currentUser.id,
        studentName: currentUser.name,
        date,
        time,
        topic,
        status: "agendada"
    };
    
    mockData.sessions.push(session);
    hideModal('scheduleModal');
    showNotification('Mentoria agendada com sucesso!', 'success');
    
    // Limpar formulário
    document.getElementById('scheduleForm').reset();
}

function loadProfile() {
    if (!currentUser) return;
    
    elements.profilePhoto.src = currentUser.photo;
    elements.profileName.textContent = currentUser.name;
    elements.profileEmail.textContent = currentUser.email;
    elements.profileType.textContent = currentUser.type === 'student' ? 'Estudante' : 'Mentor';
    
    loadUserSessions();
    loadUserGroups();
    loadUserMaterials();
}

function loadUserSessions() {
    elements.sessionsList.innerHTML = '';
    
    const userSessions = mockData.sessions.filter(s => s.studentId === currentUser.id);
    
    if (userSessions.length === 0) {
        elements.sessionsList.innerHTML = '<p>Nenhuma sessão agendada.</p>';
        return;
    }
    
    userSessions.forEach(session => {
        const sessionItem = document.createElement('div');
        sessionItem.className = 'session-item';
        sessionItem.innerHTML = `
            <h4>Sessão com ${session.mentorName}</h4>
            <p><strong>Data:</strong> ${new Date(session.date).toLocaleDateString('pt-BR')}</p>
            <p><strong>Horário:</strong> ${session.time}</p>
            <p><strong>Tópico:</strong> ${session.topic}</p>
            <p><strong>Status:</strong> ${session.status}</p>
        `;
        elements.sessionsList.appendChild(sessionItem);
    });
}

function loadUserGroups() {
    elements.myGroupsList.innerHTML = '';
    
    const userGroups = mockData.groups.filter(g => g.members.includes(currentUser.name));
    
    if (userGroups.length === 0) {
        elements.myGroupsList.innerHTML = '<p>Você não participa de nenhum grupo.</p>';
        return;
    }
    
    userGroups.forEach(group => {
        const groupItem = document.createElement('div');
        groupItem.className = 'group-item';
        groupItem.innerHTML = `
            <h4>${group.name}</h4>
            <p><strong>Matéria:</strong> ${group.subject}</p>
            <p><strong>Membros:</strong> ${group.currentMembers}/${group.maxMembers}</p>
            <p><strong>Criado por:</strong> ${group.creator}</p>
        `;
        elements.myGroupsList.appendChild(groupItem);
    });
}

function loadUserMaterials() {
    elements.myMaterialsList.innerHTML = '';
    
    const userMaterials = mockData.materials.filter(m => m.uploader === currentUser.name);
    
    if (userMaterials.length === 0) {
        elements.myMaterialsList.innerHTML = '<p>Você não enviou nenhum material.</p>';
        return;
    }
    
    userMaterials.forEach(material => {
        const materialItem = document.createElement('div');
        materialItem.className = 'material-item';
        materialItem.innerHTML = `
            <h4>${material.title}</h4>
            <p><strong>Categoria:</strong> ${material.category}</p>
            <p><strong>Data:</strong> ${new Date(material.uploadDate).toLocaleDateString('pt-BR')}</p>
            <p><strong>Arquivo:</strong> ${material.fileName}</p>
        `;
        elements.myMaterialsList.appendChild(materialItem);
    });
}

function switchProfileTab(tab) {
    elements.profileTabs.forEach(t => t.classList.remove('active'));
    elements.profileTabs.forEach(t => {
        if (t.getAttribute('data-tab') === tab) {
            t.classList.add('active');
        }
    });
    
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    document.getElementById(tab + 'Tab').classList.add('active');
}

// Funções de modal
function setupModalListeners() {
    // Fechar modais ao clicar no X
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            modal.style.display = 'none';
        });
    });
    
    // Fechar modais ao clicar fora
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
}

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'block';
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'none';
}

// Funções de notificação
function showNotification(message, type = 'success') {
    elements.notificationText.textContent = message;
    elements.notification.className = `notification ${type}`;
    elements.notification.style.display = 'flex';
    
    setTimeout(() => {
        hideNotification();
    }, 5000);
}

function hideNotification() {
    elements.notification.style.display = 'none';
}

// Funções utilitárias
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('pt-BR');
}

function formatTime(timeString) {
    return timeString;
}

// Funções globais para uso em HTML
window.downloadMaterial = downloadMaterial;
window.showMentorProfile = showMentorProfile;
window.showModal = showModal;
window.hideModal = hideModal;
