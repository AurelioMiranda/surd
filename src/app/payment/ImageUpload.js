import { useState } from 'react';
import styles from './Payment.module.css';

const ImageUpload = ({ onUpload }) => {
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      onUpload(file);
    }
  };

  return (
    <div className={styles.uploadBox}>
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className={styles.uploadInput}
      />
      {previewUrl && (
        <img src={previewUrl} alt="Preview" className={styles.uploadPreview} />
      )}
    </div>
  );
};

export default ImageUpload;
