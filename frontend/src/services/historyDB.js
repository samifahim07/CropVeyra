
const DB_NAME = "CropVeyraHistory";
const DB_VERSION = 1;
const STORE_NAME = "detections";

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, {
          keyPath: "id",
          autoIncrement: true,
        });

        store.createIndex("createdAt", "createdAt");
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveDetectionHistory(imageFile, prediction) {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");

    const record = {
      image: imageFile,
      imageName: imageFile.name,
      imageType: imageFile.type,
      plantName: prediction.plant_name,
      diseaseName: prediction.disease_name,
      confidence: prediction.confidence,
      predictedClass: prediction.predicted_class,
      topPredictions: prediction.top_predictions,
      normalizedEntropy: prediction.normalized_entropy,
      createdAt: new Date().toISOString(),
    };

    const request = transaction.objectStore(STORE_NAME).add(record);

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);

    transaction.oncomplete = () => db.close();
    transaction.onerror = () => reject(transaction.error);
  });
}

export async function getDetectionHistory() {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readonly");
    const request = transaction.objectStore(STORE_NAME).getAll();

    request.onsuccess = () => {
      const records = request.result.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );

      resolve(records);
    };

    request.onerror = () => reject(request.error);

    transaction.oncomplete = () => db.close();
  });
}

export async function getDetectionById(id) {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readonly");
    const request = transaction.objectStore(STORE_NAME).get(Number(id));

    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);

    transaction.oncomplete = () => db.close();
  });
}

export async function deleteDetectionHistory(id) {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");

    transaction.objectStore(STORE_NAME).delete(Number(id));

    transaction.oncomplete = () => {
      db.close();
      resolve(true);
    };

    transaction.onerror = () => reject(transaction.error);
  });
}

export async function clearDetectionHistory() {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");

    transaction.objectStore(STORE_NAME).clear();

    transaction.oncomplete = () => {
      db.close();
      resolve(true);
    };

    transaction.onerror = () => reject(transaction.error);
  });
}
