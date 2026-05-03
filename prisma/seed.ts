import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const posts = [
    { slug: "zimbra-correo-corporativo-lima", title: "Cómo implementar Zimbra para 500 usuarios en Lima", excerpt: "Guía completa de instalación, configuración LDAP y anti-spam para empresas peruanas que migran de Office 365.", content: "<p>Zimbra Collaboration Suite es una solución de correo y colaboración open source que ofrece una alternativa robusta a Microsoft Exchange u Office 365. En esta guía detallamos el proceso completo para una empresa peruana con 500 usuarios.</p>", category: "Correo", accentColor: "#1A3A5C", readMin: 12 },
    { slug: "zabbix-monitoreo-redes-cisco", title: "Monitoreo de redes Cisco con Zabbix 6.4", excerpt: "Templates SNMP, autodiscovery y dashboards para infraestructura de red enterprise con Zabbix.", content: "<p>Zabbix 6.4 introduce mejoras significativas para el monitoreo de dispositivos Cisco mediante SNMP v3 y autodiscovery automático.</p>", category: "Monitoreo", accentColor: "#1A4A2E", readMin: 8 },
    { slug: "ansible-automatizacion-linux", title: "Automatización de configuraciones Linux con Ansible", excerpt: "Playbooks para gestión masiva de servidores: patching, hardening y deployment en entornos enterprise.", content: "<p>Ansible permite automatizar la gestión de cientos de servidores Linux desde un único punto de control sin agentes.</p>", category: "Automatización", accentColor: "#4A1A1A", readMin: 10 },
    { slug: "proxmox-cluster-ha-ceph", title: "Cluster Proxmox con Ceph: alta disponibilidad real", excerpt: "Arquitectura de referencia para clusters Proxmox VE con storage distribuido Ceph y failover automático.", content: "<p>Proxmox VE combinado con Ceph ofrece una solución de virtualización con storage distribuido completamente open source y sin costos de licencia.</p>", category: "Monitoreo", accentColor: "#2A1A4A", readMin: 15 },
    { slug: "pfsense-firewall-empresas-peruanas", title: "pfSense como firewall enterprise: configuración para bancos", excerpt: "Configuración de pfSense con IDS/IPS Suricata, VPN y segmentación VLAN para cumplimiento SBS.", content: "<p>pfSense es el firewall open source más utilizado en entornos enterprise por su robustez y funcionalidades avanzadas de seguridad.</p>", category: "Redes", accentColor: "#1A3A3A", readMin: 18 },
    { slug: "migracion-vmware-proxmox-sin-downtime", title: "Migración VMware → Proxmox sin downtime: metodología", excerpt: "Proceso paso a paso para migrar entornos VMware vSphere a Proxmox VE manteniendo producción activa.", content: "<p>La migración de VMware a Proxmox es posible sin interrumpir los servicios de producción con la metodología y herramientas correctas.</p>", category: "Automatización", accentColor: "#3A2A1A", readMin: 20 },
    { slug: "bacula-backups-enterprise-linux", title: "Estrategia de backups enterprise con Bacula", excerpt: "Implementación de políticas 3-2-1 con Bacula para cumplimiento NIST y recuperación ante desastres.", content: "<p>Bacula es una solución de backup open source enterprise que permite implementar estrategias complejas de respaldo con retención y cifrado.</p>", category: "Respaldos", accentColor: "#2A3A1A", readMin: 11 },
    { slug: "cumplimiento-sbs-infraestructura-linux", title: "Cumplimiento SBS con infraestructura Linux en banca peruana", excerpt: "Cómo implementar los controles técnicos requeridos por la SBS usando soluciones open source.", content: "<p>La Superintendencia de Banca, Seguros y AFP (SBS) del Perú requiere controles técnicos específicos para la infraestructura tecnológica bancaria.</p>", category: "Cumplimiento", accentColor: "#1A2A4A", readMin: 14 },
  ];

  for (const post of posts) {
    await prisma.blogPost.upsert({ where: { slug: post.slug }, create: post, update: post });
  }

  const cases = [
    { slug: "banca-regional-norte", client: "Banca Regional del Norte", sector: "Banca", year: 2024, duration: "8 semanas", challenge: "Migrar 340 VMs de VMware vSphere 7 a Proxmox VE sin downtime.", solution: "Cluster Proxmox de 12 nodos con Ceph storage. Migración en paralelo con VMware activo como fallback.", quote: "Migramos 340 VMs en 72 horas sin un solo incidente. El equipo de PeruLinux es simplemente excepcional.", quoteAuthor: "CTO — Banca Regional del Norte", stack: ["Proxmox VE 8", "Ceph", "Zabbix", "pfSense", "Ansible"], metrics: { "VMs migradas": "340", "Ahorro anual": "$420K", "Downtime": "0 horas", "Uptime": "99.99%" } },
    { slug: "aseguradora-nacional", client: "Aseguradora Nacional", sector: "Seguros", year: 2024, duration: "12 semanas", challenge: "Reemplazar Exchange + SharePoint por solución open source.", solution: "Zimbra para 2,000 usuarios con LDAP y Nextcloud para colaboración.", quote: "Reducimos el costo de infraestructura en 68% el primer año.", quoteAuthor: "Gerente TI — Aseguradora Nacional", stack: ["Zimbra 10", "Nextcloud", "Zabbix", "Ansible", "HAProxy"], metrics: { "Usuarios migrados": "2,000", "Ahorro anual": "$280K", "Reducción TCO": "68%", "SLA": "99.95%" } },
    { slug: "universidad-privada-lima", client: "Universidad Privada Lima", sector: "Educación", year: 2023, duration: "6 semanas", challenge: "Infraestructura de laboratorios virtuales para 5,000 estudiantes.", solution: "Cluster Proxmox 8 nodos + 400TB Ceph. Aulas virtuales para 500 usuarios simultáneos.", quote: "Nuestros estudiantes ahora tienen acceso a laboratorios Linux reales.", quoteAuthor: "Director TI — Universidad Privada", stack: ["Proxmox VE", "Ceph", "Guacamole", "Zabbix", "FreeIPA"], metrics: { "Estudiantes": "5,000", "Concurrencia": "500", "Storage": "400TB", "Uptime": "99.9%" } },
    { slug: "gobierno-regional", client: "Gobierno Regional", sector: "Gobierno", year: 2023, duration: "16 semanas", challenge: "Modernizar datacenter con soberanía de datos y reducción de costos.", solution: "Private cloud Proxmox + Ceph, correo Zimbra, firewall pfSense. 100% software libre.", quote: "Finalmente tenemos soberanía total sobre nuestros datos y una infraestructura moderna.", quoteAuthor: "Gerente Regional de TI", stack: ["Proxmox VE", "Zimbra", "pfSense", "Bacula", "Zabbix", "FreeIPA"], metrics: { "Servidores": "24", "Ahorro anual": "$180K", "Software libre": "100%", "SLA": "99.9%" } },
    { slug: "retail-farmaceutico", client: "Cadena Farmacéutica Nacional", sector: "Retail", year: 2024, duration: "10 semanas", challenge: "Conectividad WAN y centralización de POS en 180 locales nacionales.", solution: "SD-WAN con pfSense, VPN para todos los locales y Zabbix centralizado.", quote: "Pasamos de 3 cortes de servicio por semana a cero incidentes en 6 meses.", quoteAuthor: "CIO — Cadena Farmacéutica", stack: ["pfSense", "OpenVPN", "Zabbix", "Ansible", "Rocky Linux"], metrics: { "Locales": "180", "Incidencias/mes": "0", "Latencia WAN": "-40%", "Ahorro": "$95K/año" } },
    { slug: "manufactura-industrial", client: "Empresa Manufacturera Industrial", sector: "Manufactura", year: 2023, duration: "14 semanas", challenge: "Convergencia OT/IT para monitorear 2,000 sensores industriales.", solution: "Zabbix con módulos OT/SCADA, Proxmox para virtualización de MES y ERP.", quote: "Detectamos fallos de maquinaria antes de que ocurran. El ROI fue visible en el primer trimestre.", quoteAuthor: "Gerente de Planta", stack: ["Zabbix OT", "Proxmox VE", "Grafana", "InfluxDB", "Ansible"], metrics: { "Sensores": "2,000", "MTBF": "+45%", "Alertas tempranas": "97%", "ROI": "8 meses" } },
  ];

  for (const c of cases) {
    await prisma.caseStudy.upsert({ where: { slug: c.slug }, create: c, update: c });
  }

  console.log("✅ Seed completado: 8 posts y 6 casos de éxito");
}

main().catch(console.error).finally(() => pool.end());
