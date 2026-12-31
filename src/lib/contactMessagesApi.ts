import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import type { ContactMessage } from '../types';

export const CONTACT_FULL_NAME_MIN = 2;
export const CONTACT_FULL_NAME_MAX = 80;
export const CONTACT_MESSAGE_MIN = 5;
export const CONTACT_MESSAGE_MAX = 2000;

function generateMessageId(): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 16)
      : Math.random().toString(36).slice(2, 12);
  return `msg_${Date.now()}_${rand}`;
}

export async function submitContactMessage(input: {
  fullName: string;
  message: string;
}): Promise<string> {
  const cleanName = input.fullName.trim().slice(0, CONTACT_FULL_NAME_MAX);
  const cleanMessage = input.message.trim().slice(0, CONTACT_MESSAGE_MAX);

  if (cleanName.length < CONTACT_FULL_NAME_MIN) {
    throw new Error('Lütfen adınızı ve soyadınızı girin.');
  }
  if (cleanMessage.length < CONTACT_MESSAGE_MIN) {
    throw new Error('Lütfen en az 5 karakterden oluşan bir mesaj yazın.');
  }

  const id = generateMessageId();
  const path = `contactMessages/${id}`;
  const payload: Record<string, unknown> = {
    id,
    fullName: cleanName,
    message: cleanMessage,
    status: 'unread',
    createdAt: serverTimestamp(),
  };

  if (auth.currentUser?.uid) {
    payload.senderUid = auth.currentUser.uid;
  }

  try {
    await setDoc(doc(db, 'contactMessages', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function listContactMessages(maxItems = 50): Promise<ContactMessage[]> {
  const path = 'contactMessages';
  try {
    const q = query(
      collection(db, 'contactMessages'),
      orderBy('createdAt', 'desc'),
      limit(Math.min(Math.max(1, maxItems), 100))
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      const rawCreated = data.createdAt;
      let createdAt: string | undefined;
      if (rawCreated instanceof Timestamp) {
        createdAt = rawCreated.toDate().toISOString();
      } else if (typeof rawCreated === 'string') {
        createdAt = rawCreated;
      }
      return {
        id: typeof data.id === 'string' ? data.id : d.id,
        fullName: typeof data.fullName === 'string' ? data.fullName : '',
        message: typeof data.message === 'string' ? data.message : '',
        status: data.status === 'read' ? 'read' : 'unread',
        senderUid: typeof data.senderUid === 'string' ? data.senderUid : undefined,
        createdAt,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function setContactMessageStatus(
  id: string,
  status: 'unread' | 'read'
): Promise<void> {
  const path = `contactMessages/${id}`;
  try {
    await updateDoc(doc(db, 'contactMessages', id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteContactMessage(id: string): Promise<void> {
  const path = `contactMessages/${id}`;
  try {
    await deleteDoc(doc(db, 'contactMessages', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
