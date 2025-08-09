# Configuración de Firebase

## Pasos para configurar Firebase en tu proyecto

### 1. Crear proyecto en Firebase Console
1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Haz clic en "Crear proyecto"
3. Dale un nombre a tu proyecto (ej: "agroinsumos-cabezas")
4. Sigue los pasos de configuración

### 2. Configurar Firestore Database
1. En la consola de Firebase, ve a "Firestore Database"
2. Haz clic en "Crear base de datos"
3. Selecciona "Comenzar en modo de prueba" (para desarrollo)
4. Elige la ubicación más cercana a tu región

### 3. Obtener configuración de la app
1. En la consola de Firebase, ve a "Configuración del proyecto"
2. En la pestaña "General", haz clic en "Agregar app"
3. Selecciona "Web" y registra tu app
4. Copia la configuración que aparece

### 4. Actualizar configuración en el proyecto
1. Abre el archivo `src/firebase/config.js`
2. Reemplaza la configuración de ejemplo con tu configuración real:

```javascript
const firebaseConfig = {
  apiKey: "tu-api-key-real",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto-id",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "123456789",
  appId: "tu-app-id"
};
```

### 5. Crear colección de productos
1. En Firestore Database, haz clic en "Comenzar colección"
2. ID de la colección: `products`
3. Agrega documentos con la siguiente estructura:

```json
{
  "nombre": "Fertilizante NPK 15-15-15",
  "categoria": "insumos",
  "descripcion": "Fertilizante balanceado de alta calidad para todo tipo de cultivos",
  "precio": 2500,
  "stock": 50,
  "imagen": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400"
}
```

### 6. Configurar reglas de Firestore
En la pestaña "Reglas" de Firestore, usa estas reglas para desarrollo:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

**⚠️ IMPORTANTE:** Estas reglas permiten acceso total. Para producción, debes configurar reglas más restrictivas.

### 7. Probar la aplicación
1. Ejecuta `npm run dev`
2. Verifica que los productos se cargan desde Firebase
3. Prueba agregar productos al carrito
4. Prueba el proceso de checkout

## Estructura de datos recomendada

### Colección: products
- `nombre`: string
- `categoria`: string (insumos, quimicos, semillas)
- `descripcion`: string
- `precio`: number
- `stock`: number
- `imagen`: string (URL)

### Colección: orders
- `buyer`: object (nombre, email, telefono, direccion)
- `items`: array
- `total`: number
- `date`: timestamp
