# @bigso/ui-angular

Componentes Angular canónicos de BIGSO. El Profile Menu es presentacional: recibe identidad,
tenants y aplicaciones activas, y emite intenciones de navegación, cambio de tenant y logout.
No accede a HTTP, Router, storage ni servicios de autenticación.

El host debe mantener una sola sesión tenant-scoped por aplicación. Ante `tenantSelected`, revoca
la sesión local anterior antes de crear la nueva. Este flujo no cierra la sesión SSO global.
