import { collection, addDoc, getDocs, query, where, orderBy } from 'firebase/firestore';
import { db } from '../firebase/firebase';

// Save order to Firebase
export const createOrder = async (orderData) => {
  try {
    const ordersCollection = collection(db, 'orders');
    const orderWithTimestamp = {
      ...orderData,
      createdAt: new Date().toISOString(),
      status: 'pending'
    };
    const docRef = await addDoc(ordersCollection, orderWithTimestamp);
    console.log('Order saved with ID:', docRef.id);
    return { id: docRef.id, ...orderWithTimestamp };
  } catch (error) {
    console.error('Error creating order:', error);
    throw error;
  }
};

// Get orders by phone number
export const getOrdersByPhone = async (phone) => {
  try {
    const ordersCollection = collection(db, 'orders');
    const q = query(
      ordersCollection, 
      where('phone', '==', phone),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const orders = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return orders;
  } catch (error) {
    console.error('Error getting orders:', error);
    return [];
  }
};

// Get all orders (for admin)
export const getAllOrders = async () => {
  try {
    const ordersCollection = collection(db, 'orders');
    const q = query(ordersCollection, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const orders = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return orders;
  } catch (error) {
    console.error('Error getting all orders:', error);
    return [];
  }
};