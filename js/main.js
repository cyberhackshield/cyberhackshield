// Initialize Lucide Icons when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
	lucide.createIcons();
	initMatrixBackground();
	initTypingAnimation();
	initMobileMenu();
	initSmoothScroll();
	initScrollAnimations();
	initNavigationHighlight();
	loadAllData();
	initContactForm();
});

// Matrix Background Animation
function initMatrixBackground() {
	const canvas = document.getElementById('matrix-canvas');
	if (!canvas) return;
	
	const ctx = canvas.getContext('2d');
	
	function resizeCanvas() {
		canvas.width = window.innerWidth;
		canvas.height = window.innerHeight;
	}
	
	resizeCanvas();
	window.addEventListener('resize', resizeCanvas);
	
	const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*';
	const fontSize = 14;
	const columns = canvas.width / fontSize;
	const drops = [];
	
	for (let i = 0; i < columns; i++) {
		drops[i] = Math.random() * -100;
	}
	
	function drawMatrix() {
		ctx.fillStyle = 'rgba(10, 10, 10, 0.05)';
		ctx.fillRect(0, 0, canvas.width, canvas.height);
		
		ctx.fillStyle = '#00ff9c';
		ctx.font = fontSize + 'px monospace';
		
		for (let i = 0; i < drops.length; i++) {
			const text = chars[Math.floor(Math.random() * chars.length)];
			ctx.fillText(text, i * fontSize, drops[i] * fontSize);
			
			if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
				drops[i] = 0;
			}
			drops[i]++;
		}
	}
	
	setInterval(drawMatrix, 35);
}

// Typing Animation
function initTypingAnimation() {
	const texts = [
		'Cybersecurity Enthusiast',
		'Ethical Hacking Learner',
		'TryHackMe Practitioner',
		'Future Security Engineer'
	];
	
	let textIndex = 0;
	let charIndex = 0;
	let isDeleting = false;
	const typingElement = document.getElementById('typing-text');
	
	if (!typingElement) return;
	
	function type() {
		const currentText = texts[textIndex];
		
		if (isDeleting) {
			typingElement.textContent = currentText.substring(0, charIndex - 1);
			charIndex--;
		} else {
			typingElement.textContent = currentText.substring(0, charIndex + 1);
			charIndex++;
		}
		
		let typeSpeed = isDeleting ? 50 : 100;
		
		if (!isDeleting && charIndex === currentText.length) {
			typeSpeed = 2000;
			isDeleting = true;
		} else if (isDeleting && charIndex === 0) {
			isDeleting = false;
			textIndex = (textIndex + 1) % texts.length;
			typeSpeed = 500;
		}
		
		setTimeout(type, typeSpeed);
	}
	
	type();
}

// Mobile Menu Toggle
function initMobileMenu() {
	const mobileMenuBtn = document.getElementById('mobile-menu-btn');
	const mobileMenu = document.getElementById('mobile-menu');
	const closeMenuBtn = document.getElementById('close-menu');
	const mobileLinks = document.querySelectorAll('.mobile-link');
	
	function toggleMenu() {
		mobileMenu.classList.toggle('active');
		document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
	}
	
	if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', toggleMenu);
	if (closeMenuBtn) closeMenuBtn.addEventListener('click', toggleMenu);
	mobileLinks.forEach(link => link.addEventListener('click', toggleMenu));
}

// Smooth Scroll
function initSmoothScroll() {
	document.querySelectorAll('a[href^="#"]').forEach(anchor => {
		anchor.addEventListener('click', function (e) {
			e.preventDefault();
			const target = document.querySelector(this.getAttribute('href'));
			if (target) {
				const offsetTop = target.offsetTop - 80; // Account for fixed nav
				window.scrollTo({
					top: offsetTop,
					behavior: 'smooth'
				});
			}
		});
	});
}

// Scroll Animations (Intersection Observer)
function initScrollAnimations() {
	const observerOptions = {
		threshold: 0.1,
		rootMargin: '0px 0px -50px 0px'
	};
	
	const observer = new IntersectionObserver((entries) => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				entry.target.classList.add('visible');
			}
		});
	}, observerOptions);
	
	document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// Navigation Active State
function initNavigationHighlight() {
	const sections = document.querySelectorAll('section[id]');
	
	window.addEventListener('scroll', () => {
		let current = '';
		const scrollPos = window.scrollY + 100;
		
		sections.forEach(section => {
			const sectionTop = section.offsetTop;
			const sectionHeight = section.offsetHeight;
			if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
				current = section.getAttribute('id');
			}
		});
		
		document.querySelectorAll('nav a').forEach(link => {
			link.classList.remove('text-[#00ff9c]');
			if (link.getAttribute('href') === `#${current}`) {
				link.classList.add('text-[#00ff9c]');
			}
		});
	});
}

// Skills Data
const skillsData = [
	{ name: 'Linux', icon: 'terminal', level: 'Advanced' },
{ name: 'Python', icon: 'code-2', level: 'Intermediate' },
{ name: 'Networking', icon: 'network', level: 'Intermediate' },
{ name: 'Nmap', icon: 'scan-line', level: 'Advanced' },
{ name: 'Metasploit', icon: 'bug', level: 'Intermediate' },
{ name: 'Burp Suite', icon: 'shield-check', level: 'Intermediate' },
{ name: 'Wireshark', icon: 'activity', level: 'Intermediate' },
{ name: 'Web Security', icon: 'globe', level: 'Learning' }
];

// Render Skills
function renderSkills() {
	const container = document.getElementById('skills-container');
	if (!container) return;
	
	skillsData.forEach(skill => {
		const card = document.createElement('div');
		card.className = 'skill-card p-6 rounded-lg flex flex-col items-center text-center';
		card.innerHTML = `
		<div class="w-12 h-12 rounded-full bg-[#00ff9c]/10 flex items-center justify-center mb-3 text-[#00ff9c]">
		<i data-lucide="${skill.icon}" class="w-6 h-6"></i>
		</div>
		<h3 class="font-bold text-white mb-1">${skill.name}</h3>
		<span class="text-xs text-[#00ff9c] font-mono">${skill.level}</span>
		`;
		container.appendChild(card);
	});
	
	lucide.createIcons();
}

// Load JSON Data
async function loadJSON(filename) {
	try {
		const response = await fetch(`data/${filename}`);
		if (!response.ok) throw new Error(`Failed to load ${filename}`);
		return await response.json();
	} catch (error) {
		console.error(`Error loading ${filename}:`, error);
		return null;
	}
}

// Load All Data
async function loadAllData() {
	renderSkills();
	
	const [labs, projects, certificates, achievements] = await Promise.all([
		loadJSON('labs.json'),
																		   loadJSON('projects.json'),
																		   loadJSON('certificates.json'),
																		   loadJSON('achievements.json')
	]);
	
	if (labs) renderLabs(labs);
	if (projects) renderProjects(projects);
	if (certificates) renderCertificates(certificates);
	if (achievements) renderAchievements(achievements);
}

// Render Labs
function renderLabs(data) {
	const tbody = document.getElementById('labs-table-body');
	const loading = document.getElementById('labs-loading');
	
	if (!tbody || !loading) return;
	loading.style.display = 'none';
	
	data.labs.forEach(lab => {
		const row = document.createElement('tr');
		
		const statusColor = lab.status === 'completed' ? 'bg-green-500' : 'bg-yellow-500';
		const statusText = lab.status === 'completed' ? 'Completed' : 'In Progress';
		
		let difficultyClass = '';
		if (lab.difficulty === 'Easy') difficultyClass = 'difficulty-easy';
		else if (lab.difficulty === 'Medium') difficultyClass = 'difficulty-medium';
		else if (lab.difficulty === 'Hard') difficultyClass = 'difficulty-hard';
		
		row.innerHTML = `
		<td class="py-4 pl-4 text-white font-medium">${lab.name}</td>
		<td class="py-4 text-gray-400">${lab.category}</td>
		<td class="py-4"><span class="${difficultyClass}">${lab.difficulty}</span></td>
		<td class="py-4">
		<div class="flex items-center gap-2">
		<div class="w-2 h-2 rounded-full ${statusColor}"></div>
		<span class="text-gray-400">${statusText}</span>
		</div>
		</td>
		<td class="py-4 pr-4 text-gray-500 text-xs">${lab.date}</td>
		`;
		tbody.appendChild(row);
	});
}

// Render Projects
function renderProjects(data) {
	const container = document.getElementById('projects-container');
	const loading = document.getElementById('projects-loading');
	
	if (!container || !loading) return;
	loading.style.display = 'none';
	
	data.projects.forEach(project => {
		const card = document.createElement('div');
		card.className = 'skill-card rounded-lg overflow-hidden flex flex-col';
		card.innerHTML = `
		<div class="p-6 flex-1">
		<div class="flex items-start justify-between mb-4">
		<div class="w-10 h-10 rounded bg-[#00ff9c]/10 flex items-center justify-center text-[#00ff9c]">
		<i data-lucide="folder" class="w-5 h-5"></i>
		</div>
		<a href="${project.github}" target="_blank" class="text-gray-500 hover:text-[#00ff9c] transition-colors">
		<i data-lucide="github" class="w-5 h-5"></i>
		</a>
		</div>
		<h3 class="text-lg font-bold text-white mb-2">${project.title}</h3>
		<p class="text-gray-400 text-sm mb-4 leading-relaxed">${project.description}</p>
		<div class="flex flex-wrap gap-2">
		${project.tech.map(t => `<span class="px-2 py-1 bg-[#1a1a1a] rounded text-xs text-[#00ff9c] font-mono">${t}</span>`).join('')}
		</div>
		</div>
		<div class="px-6 py-4 border-t border-[#1a1a1a] bg-[#0a0a0a]">
		<a href="${project.github}" target="_blank" class="text-sm text-[#00ff9c] hover:underline flex items-center gap-1">
		View Project <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
		</a>
		</div>
		`;
		container.appendChild(card);
	});
	
	lucide.createIcons();
}

// Render Certificates
function renderCertificates(data) {
	const container = document.getElementById('certificates-container');
	const loading = document.getElementById('certificates-loading');
	
	if (!container || !loading) return;
	loading.style.display = 'none';
	
	data.certificates.forEach(cert => {
		const card = document.createElement('div');
		card.className = 'cert-card border border-[#1a1a1a]';
		card.innerHTML = `
		<div class="relative aspect-[4/3] overflow-hidden">
		<img src="${cert.image}" alt="${cert.name}" loading="lazy">
		<div class="cert-overlay">
		<div class="w-full">
		<p class="text-white font-bold text-sm">${cert.name}</p>
		<p class="text-[#00ff9c] text-xs">${cert.platform} • ${cert.date}</p>
		</div>
		</div>
		</div>
		<div class="p-4">
		<h3 class="font-bold text-white text-sm mb-1 truncate">${cert.name}</h3>
		<div class="flex items-center justify-between text-xs text-gray-500">
		<span>${cert.platform}</span>
		<span>${cert.date}</span>
		</div>
		</div>
		`;
		container.appendChild(card);
	});
}

// Render Achievements
function renderAchievements(data) {
	const container = document.getElementById('achievements-container');
	const loading = document.getElementById('achievements-loading');
	
	if (!container || !loading) return;
	loading.style.display = 'none';
	
	data.achievements.forEach(ach => {
		const item = document.createElement('div');
		item.className = 'neon-box p-6 rounded-lg flex items-start gap-4 hover:bg-[#00ff9c]/5 transition-colors';
		item.innerHTML = `
		<div class="w-12 h-12 rounded-full bg-[#00ff9c]/10 flex items-center justify-center text-[#00ff9c] flex-shrink-0">
		<i data-lucide="${ach.icon}" class="w-6 h-6"></i>
		</div>
		<div class="flex-1">
		<div class="flex items-start justify-between mb-1">
		<h3 class="font-bold text-white">${ach.title}</h3>
		<span class="text-xs text-gray-500 font-mono">${ach.date}</span>
		</div>
		<p class="text-gray-400 text-sm">${ach.description}</p>
		</div>
		`;
		container.appendChild(item);
	});
	
	lucide.createIcons();
}

// Contact Form Handler
function initContactForm() {
	const form = document.getElementById('contact-form');
	if (!form) return;
	
	form.addEventListener('submit', function(e) {
		e.preventDefault();
		showToast('Message sent successfully! I\'ll get back to you soon.');
		this.reset();
	});
}

// Toast Notification
function showToast(message) {
	const toast = document.getElementById('toast');
	const toastMessage = document.getElementById('toast-message');
	
	if (!toast || !toastMessage) return;
	
	toastMessage.textContent = message;
	toast.classList.remove('translate-y-20', 'opacity-0');
	
	setTimeout(() => {
		toast.classList.add('translate-y-20', 'opacity-0');
	}, 3000);
}

// Download Resume Handler
function downloadResume() {
	showToast('Resume download started...');
	// In production, implement actual file download
	// window.open('assets/resume.pdf', '_blank');
}

// Expose functions to global scope for HTML onclick handlers
window.downloadResume = downloadResume;
