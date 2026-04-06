# Documentación del proyecto

Documentación funcional de la **Plataforma de Lead Generation, Scraping y Outreach Automático con IA**.

## Documentos principales

- [overview.md](../overview.md) – Visión general, arquitectura, modelo de datos y fases de desarrollo
- [specification.md](../specification.md) – Especificación funcional, actores, reglas y criterios

## Anexos (documentation/)

| Documento | Descripción |
|-----------|-------------|
| [bpmn-flow.md](bpmn-flow.md) | Diagramas de flujo BPMN (Mermaid) y lectura semántica |
| [use-cases-by-role.md](use-cases-by-role.md) | Casos de uso por rol (Admin, Sales, Ops, IA/QA, Manual) |
| [edge-cases-and-errors.md](edge-cases-and-errors.md) | Casos edge y errores esperados con estrategia de manejo |
| [ai-prompts-spec.md](ai-prompts-spec.md) | Especificación exacta de prompts IA con contratos JSON |
| [jira-linear-backlog.md](jira-linear-backlog.md) | Backlog priorizado para Jira/Linear |
| [technologias.md](technologias.md) | Tecnologías del proyecto: especificación y justificación |
| [PROTOCOLO-EQUIPO.md](PROTOCOLO-EQUIPO.md) | Protocolo interno: Git, ramas, PRs, parejas, Coolify |
| [CHECKLIST-DESPLIEGUE-COOLIFY.md](CHECKLIST-DESPLIEGUE-COOLIFY.md) | Checklist de despliegue en Coolify (Staging/Producción) |
| [TAREAS-POR-PAREJA.md](TAREAS-POR-PAREJA.md) | Tareas específicas asignadas a cada una de las 4 parejas |

## Documentación UI/UX por pareja (análisis funcional + propuestas de pantallas)

| Documento | Área | Descripción |
|-----------|------|-------------|
| [INVENTARIO-PANTALLAS-POR-PAREJA.md](INVENTARIO-PANTALLAS-POR-PAREJA.md) | — | Inventario definitivo de pantallas por pareja (17 pantallas) |
| [PLANTILLA-DOC-PAREJA.md](PLANTILLA-DOC-PAREJA.md) | — | Plantilla estándar para documentos de área |
| [pareja-1-frontend-core-leads-kanban.md](pareja-1-frontend-core-leads-kanban.md) | P1 | Leads: listado, Kanban, detalle, timeline |
| [pareja-2-frontend-comunicacion-inbox-emails.md](pareja-2-frontend-comunicacion-inbox-emails.md) | P2 | Inbox, conversación, composer, respuesta sugerida IA |
| [pareja-3-admin-operaciones.md](pareja-3-admin-operaciones.md) | P3 | Admin: dashboard, jobs, discovery, scraping, logs |
| [pareja-4-automatizaciones-configuracion.md](pareja-4-automatizaciones-configuracion.md) | P4 | Secuencias, automatizaciones, configuración global |
| [REVISION-FINAL-DOCS-UIUX.md](REVISION-FINAL-DOCS-UIUX.md) | — | Revisión cruzada y criterios de aceptación compartidos |

## Glosario unificado

- **Estados del lead:** NEW, DISCOVERED, SCRAPED, ENRICHED, READY_TO_SEND, EMAIL_SENT, WAITING_REPLY, ENGAGED, MANUAL, WON, LOST
- **Intents:** interested, question, objection, not_interested, unsubscribe, auto_reply
- **Next actions:** manual, close_lost, pause_sequence, auto_reply
