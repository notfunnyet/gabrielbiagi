/**
 * Dados pessoais exibidos no site.
 * Preencha apenas com informações reais: campos vazios simplesmente não aparecem.
 */
export const profile = {
  name: 'Gabriel Biagi Souza',
  role: 'Desenvolvedor Full-Stack',
  tagline: 'Do banco de dados ao último pixel.',

  // Contato — deixe '' para ocultar.
  email: '', // ← COLE AQUI seu e-mail. Ex.: 'nome@dominio.com'
  github: 'https://github.com/notfunnyet',
  linkedin: '', // ex.: 'https://www.linkedin.com/in/seu-perfil'

  // Outras redes (opcional). Ex.: [{ label: 'Instagram', url: 'https://instagram.com/seu-usuario' }]
  socials: [],
};

const stripProtocol = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

/** Lista normalizada de canais de contato preenchidos. */
export function getContactLinks() {
  const links = [];
  if (profile.email) {
    links.push({ label: 'E-mail', href: `mailto:${profile.email}`, display: profile.email, external: false });
  }
  if (profile.github) {
    links.push({ label: 'GitHub', href: profile.github, display: stripProtocol(profile.github), external: true });
  }
  if (profile.linkedin) {
    links.push({ label: 'LinkedIn', href: profile.linkedin, display: stripProtocol(profile.linkedin), external: true });
  }
  profile.socials
    .filter((s) => s && s.url)
    .forEach((s) => links.push({ label: s.label, href: s.url, display: stripProtocol(s.url), external: true }));
  return links;
}
