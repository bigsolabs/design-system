# API de Layouts

Los Layouts son componentes presentacionales. Reciben contenido mediante proyección Angular; el host conserva rutas, estado, datos, permisos y servicios. L02–L11 exponen regiones compositivas, no otro landmark `main`; se montan dentro del `main` del shell o del host. Las clases visuales usan tokens semánticos Bigso y Spartan Luma.

| ID | Export / selector | Proyección de contenido |
|---|---|---|
| L01 Application Shell | `BigsoApplicationShellComponent`; `<bigso-application-shell>` (alias compatible de `BigsoAdminLayoutComponent` / `<bigso-admin-layout>`) | `bigsoAdminBrand`, `bigsoAdminHeader`, `bigsoAdminFooter` y contenido principal. `navigation` requerido; conserva las entradas y el comportamiento existentes. |
| L02 Dashboard | `BigsoDashboardLayoutComponent`; `<bigso-dashboard-layout>` | `bigsoLayoutHeader`, `bigsoDashboardMetrics`, `bigsoDashboardReports`, `bigsoLayoutContent`. `label` opcional. |
| L03 Collection / CRUD | `BigsoCollectionLayoutComponent`; `<bigso-collection-layout>` | `bigsoLayoutHeader`, `bigsoCollectionFilters`, `bigsoCollectionResults`, `bigsoLayoutContent`. `label` opcional. |
| L04 Entity Detail | `BigsoEntityDetailLayoutComponent`; `<bigso-entity-detail-layout>` | `bigsoLayoutHeader`, `bigsoEntitySections`, `bigsoEntityAside`, `bigsoLayoutContent`. `label` opcional. |
| L05 Master–Detail | `BigsoMasterDetailLayoutComponent`; `<bigso-master-detail-layout>` | `bigsoLayoutHeader`, `bigsoMasterList`, `bigsoMasterDetail`. `label`, `listLabel` y `detailLabel` opcionales. |
| L06 Settings | `BigsoSettingsLayoutComponent`; `<bigso-settings-layout>` | `bigsoLayoutHeader`, `bigsoSettingsNavigation`, `bigsoSettingsSection`. `label` y `sectionsLabel` opcionales. |
| L07 Authentication | `BigsoAuthenticationLayoutComponent`; `<bigso-authentication-layout>` | `bigsoAuthBrand`, `bigsoAuthForm`, `bigsoAuthFooter`. `label` opcional. |
| L08 Wizard | `BigsoWizardLayoutComponent`; `<bigso-wizard-layout>` | `bigsoLayoutHeader`, `bigsoWizardProgress`, `bigsoWizardStep`, `bigsoWizardActions`. `label` y `stepsLabel` opcionales. |
| L09 Workspace | `BigsoWorkspaceLayoutComponent`; `<bigso-workspace-layout>` | `bigsoWorkspaceHeader`, `bigsoWorkspaceToolbar`, `bigsoWorkspaceCanvas`, `bigsoWorkspaceContext`. `label` opcional. |
| L10 Documentation | `BigsoDocumentationLayoutComponent`; `<bigso-documentation-layout>` | `bigsoDocumentationNavigation`, `bigsoLayoutHeader`, `bigsoDocumentationContent`, `bigsoDocumentationPager`. `label` y `navigationLabel` opcionales. |
| L11 Marketing | `BigsoMarketingLayoutComponent`; `<bigso-marketing-layout>` | `bigsoMarketingHeader`, `bigsoMarketingContent`, `bigsoMarketingFooter`. `label` opcional. |

Ejemplo:

```html
<bigso-dashboard-layout>
  <header bigsoLayoutHeader>
    <h1>Resumen operativo</h1>
  </header>
  <bigso-metrics bigsoDashboardMetrics [metrics]="metrics" />
  <bigso-chart-panel bigsoDashboardReports title="Actividad semanal">
    <app-chart />
  </bigso-chart-panel>
</bigso-dashboard-layout>
```

El runbook local presenta los once tipos y su composición en `http://127.0.0.1:47007/?demo=layouts`. Los ejemplos son demostrativos; no implican integración de rutas, autenticación, persistencia o servicios.
