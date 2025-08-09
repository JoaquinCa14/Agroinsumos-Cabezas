import { db } from '../firebase/config';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';

// Obtener todos los productos
export const getProducts = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'products'));
    const products = [];
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    return products;
  } catch (error) {
    console.error('Error obteniendo productos:', error);
    return [];
  }
};

// Obtener productos por categoría
export const getProductsByCategory = async (category) => {
  try {
    const querySnapshot = await getDocs(collection(db, 'products'));
    const products = [];
    querySnapshot.forEach((doc) => {
      const product = { id: doc.id, ...doc.data() };
      if (product.categoria === category) {
        products.push(product);
      }
    });
    return products;
  } catch (error) {
    console.error('Error obteniendo productos por categoría:', error);
    return [];
  }
};

// Obtener un producto específico
export const getProduct = async (id) => {
  try {
    const docRef = doc(db, 'products', id);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    } else {
      console.log('No se encontró el producto');
      return null;
    }
  } catch (error) {
    console.error('Error obteniendo producto:', error);
    return null;
  }
};
