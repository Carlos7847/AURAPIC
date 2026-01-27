<script setup lang="ts">
useSeoMeta({
  title: "Política de Privacidad",
  description:
    "Conoce cómo AuraPic protege y utiliza tus datos personales y las imágenes que procesas en nuestra plataforma.",
});
</script>

<template>
  <div class="py-12 lg:py-20">
    <UContainer class="max-w-4xl">
      <h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-8">
        Política de Privacidad
      </h1>

      <div class="prose prose-gray dark:prose-invert max-w-none">
        <p class="text-gray-500">
          Última actualización:
          {{
            new Date().toLocaleDateString("es-ES", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })
          }}
        </p>

        <h2>1. Información que Recopilamos</h2>
        <p>Recopilamos información que nos proporcionas directamente:</p>
        <ul>
          <li>
            <strong>Información de cuenta:</strong> Email, nombre, contraseña
            encriptada
          </li>
          <li>
            <strong>Imágenes:</strong> Las fotografías que subes para procesar
          </li>
          <li>
            <strong>Datos de uso:</strong> Cómo interactúas con el Servicio
          </li>
          <li>
            <strong>Información de pago:</strong> Procesada de forma segura por
            nuestros proveedores
          </li>
        </ul>

        <h2>2. Cómo Usamos tu Información</h2>
        <p>Utilizamos la información recopilada para:</p>
        <ul>
          <li>Proveer y mejorar el Servicio</li>
          <li>Procesar tus imágenes con nuestra tecnología de IA</li>
          <li>Enviar notificaciones sobre tu cuenta y el servicio</li>
          <li>Responder a tus consultas de soporte</li>
          <li>Prevenir fraude y actividades maliciosas</li>
        </ul>

        <h2>3. Almacenamiento de Imágenes</h2>
        <p>
          <strong>Importante:</strong> Tus imágenes originales y procesadas se
          almacenan de forma segura en servidores encriptados. Puedes eliminar
          tus imágenes en cualquier momento desde tu panel de control. Las
          imágenes eliminadas se borran permanentemente en un plazo de 30 días.
        </p>

        <h2>4. Compartir Información</h2>
        <p>
          <strong>No vendemos tu información personal.</strong> Solo compartimos
          datos con:
        </p>
        <ul>
          <li>
            Proveedores de servicios que nos ayudan a operar la plataforma
          </li>
          <li>Autoridades legales cuando sea requerido por ley</li>
          <li>En caso de fusión o adquisición empresarial</li>
        </ul>

        <h2>5. Seguridad</h2>
        <p>
          Implementamos medidas de seguridad estándar de la industria,
          incluyendo:
        </p>
        <ul>
          <li>Encriptación TLS para transmisión de datos</li>
          <li>Encriptación AES-256 para datos almacenados</li>
          <li>Autenticación de dos factores disponible</li>
          <li>Monitoreo continuo de seguridad</li>
        </ul>

        <h2>6. Tus Derechos</h2>
        <p>Tienes derecho a:</p>
        <ul>
          <li>Acceder a tus datos personales</li>
          <li>Corregir información inexacta</li>
          <li>Eliminar tu cuenta y datos asociados</li>
          <li>Exportar tus datos en formato portable</li>
          <li>Oponerte al procesamiento de tus datos</li>
        </ul>

        <h2>7. Cookies</h2>
        <p>
          Utilizamos cookies esenciales para el funcionamiento del servicio y
          cookies analíticas para mejorar la experiencia. Puedes gestionar tus
          preferencias de cookies en cualquier momento.
        </p>

        <h2>8. Menores de Edad</h2>
        <p>
          El Servicio no está dirigido a menores de 18 años. No recopilamos
          intencionalmente información de menores.
        </p>

        <h2>9. Cambios a esta Política</h2>
        <p>
          Podemos actualizar esta política periódicamente. Te notificaremos de
          cambios significativos por email o mediante un aviso en el Servicio.
        </p>

        <h2>10. Contacto</h2>
        <p>
          Para ejercer tus derechos o consultas sobre privacidad:
          <a
            href="mailto:privacy@aurapic.com"
            class="text-blue-600 hover:underline"
            >privacy@aurapic.com</a
          >
        </p>
      </div>
    </UContainer>
  </div>
</template>
