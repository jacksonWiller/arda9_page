import React, { useState } from 'react';
import './styles.css';

const Home: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Formulário enviado:', formData);
    // Aqui você pode adicionar a lógica para enviar o formulário
    setFormData({ name: '', email: '', company: '', message: '' });
    alert('Mensagem enviada com sucesso!');
  };
  const services = [
    {
      title: "Desenvolvimento Sob Medida",
      description:
        "Criamos sistemas web, APIs, plataformas internas e soluções personalizadas para atender às necessidades reais do seu negócio.",
    },
    {
      title: "Modernização de Sistemas",
      description:
        "Atualizamos aplicações legadas, melhoramos performance, arquitetura e experiência do usuário sem comprometer a operação.",
    },
    {
      title: "Cloud e Integrações",
      description:
        "Integramos serviços, automatizamos processos e levamos sua operação para a nuvem com foco em escala, segurança e eficiência.",
    },
  ];

  const process = [
    "Entendimento do negócio e levantamento de requisitos",
    "Planejamento técnico e definição da arquitetura",
    "Desenvolvimento iterativo com entregas contínuas",
    "Testes, publicação e acompanhamento pós-entrega",
  ];

  const projects = [
    {
      name: "Portal de Gestão Empresarial",
      result: "Centralização de processos, relatórios e acesso a dados em tempo real.",
    },
    {
      name: "Aplicação de Atendimento Digital",
      result: "Melhoria da experiência do cliente com automação e escalabilidade.",
    },
    {
      name: "API de Integração Multissistemas",
      result: "Conexão segura entre plataformas, reduzindo retrabalho e falhas operacionais.",
    },
  ];

  const stats = [
    { value: "+50", label: "Projetos entregues" },
    { value: "99,9%", label: "Disponibilidade" },
    { value: "+10", label: "Tecnologias dominadas" },
    { value: "100%", label: "Foco em qualidade" },
  ];

  return (
    <div className="home-container">
      <header className="home-header">
        <div className="header-content">
          <div>
            <div className="logo-title">arda9</div>
            <div className="logo-subtitle">Soluções em software sob medida</div>
          </div>
          <nav className="header-nav">
            <a href="#servicos">Serviços</a>
            <a href="#processo">Processo</a>
            <a href="#projetos">Projetos</a>
            <a href="#contato">Contato</a>
          </nav>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-badge">
            Transformamos ideias em produtos digitais
          </span>
          <h1 className="hero-title">
            Desenvolvimento de software com foco em resultado, escala e confiança.
          </h1>
          <p className="hero-description">
            Criamos sistemas, plataformas e integrações para empresas que precisam de tecnologia sólida para crescer com segurança e velocidade.
          </p>
          <div className="hero-buttons">
            <a href="#contato" className="btn btn-primary">
              Solicitar orçamento
            </a>
            <a href="#projetos" className="btn btn-secondary">
              Ver projetos
            </a>
          </div>
        </div>

        <div className="stats-grid">
          {stats.map((item) => (
            <div key={item.label} className="stat-card">
              <div className="stat-value">{item.value}</div>
              <div className="stat-label">{item.label}</div>
            </div>
          ))}
          <div className="expertise-card">
            <div className="expertise-label">Especialistas em</div>
            <div className="expertise-title">Web, APIs, cloud, automações e modernização de sistemas</div>
            <p className="expertise-description">
              Atendemos empresas que buscam velocidade de entrega sem abrir mão de arquitetura, segurança e qualidade de código.
            </p>
          </div>
        </div>
      </section>

      <section id="servicos" className="section">
        <div className="section-header">
          <p className="section-label">Serviços</p>
          <h2 className="section-title">
            Soluções sob medida para cada etapa do seu negócio
          </h2>
        </div>
        <div className="services-container">
          {services.map((service) => (
            <div key={service.title} className="service-card">
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="processo" className="process-section">
        <div className="section">
          <div className="section-header">
            <p className="section-label">Como trabalhamos</p>
            <h2 className="section-title">
              Processo claro, ágil e orientado à entrega de valor
            </h2>
          </div>
          <div className="process-container">
            {process.map((step, index) => (
              <div key={step} className="process-card">
                <div className="process-number">0{index + 1}</div>
                <p className="process-text">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projetos" className="section">
        <div className="section-header">
          <p className="section-label">Projetos</p>
          <h2 className="section-title">
            Exemplos do tipo de solução que podemos construir
          </h2>
        </div>
        <div className="projects-container">
          {projects.map((project) => (
            <div key={project.name} className="project-card">
              <div className="project-name">{project.name}</div>
              <p className="project-result">{project.result}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contato" className="contact-section">
        <div className="contact-wrapper">
          <div className="contact-info">
            <p className="section-label">Contato</p>
            <h2>
              Vamos criar o próximo software da sua empresa
            </h2>
            <p>
              Fale com nosso time para tirar sua ideia do papel, modernizar um sistema existente ou acelerar a evolução tecnológica do seu negócio.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Seu nome"
              className="form-input"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Seu e-mail"
              className="form-input"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
            <input
              type="text"
              name="company"
              placeholder="Empresa"
              className="form-input"
              value={formData.company}
              onChange={handleInputChange}
            />
            <textarea
              name="message"
              placeholder="Conte um pouco sobre o seu projeto"
              rows={5}
              className="form-textarea"
              value={formData.message}
              onChange={handleInputChange}
              required
            />
            <button type="submit" className="submit-btn">
              Enviar mensagem
            </button>
          </form>
        </div>
      </section>

      <footer className="home-footer">
        © 2026 arda9. Todos os direitos reservados.
      </footer>
    </div>
  );
};

export default Home;
