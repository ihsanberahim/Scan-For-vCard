export interface CardLayout {
  ymin: number;
  xmin: number;
  ymax: number;
  xmax: number;
  rotation: number; // 0, 90, 180, 270
}

export const processImage = (base64Image: string, layout: CardLayout): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error("Could not get canvas context"));
        return;
      }

      const { xmin, ymin, xmax, ymax, rotation } = layout;
      
      // Calculate crop dimensions based on normalized coordinates
      const cropX = xmin * img.width;
      const cropY = ymin * img.height;
      const cropWidth = (xmax - xmin) * img.width;
      const cropHeight = (ymax - ymin) * img.height;

      // Handle Rotation
      // If rotated 90 or 270, swap width/height for the target canvas
      if (rotation === 90 || rotation === 270) {
        canvas.width = cropHeight;
        canvas.height = cropWidth;
      } else {
        canvas.width = cropWidth;
        canvas.height = cropHeight;
      }

      // Transform context to handle rotation
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((rotation * Math.PI) / 180);

      // Draw the image
      // We need to draw the crop area centered in the rotated context
      // When rotated, we draw as if unrotated, but offset by center
      if (rotation === 90 || rotation === 270) {
        ctx.drawImage(
            img, 
            cropX, cropY, cropWidth, cropHeight, 
            -cropWidth / 2, -cropHeight / 2, cropWidth, cropHeight
        );
      } else {
        ctx.drawImage(
            img, 
            cropX, cropY, cropWidth, cropHeight, 
            -cropWidth / 2, -cropHeight / 2, cropWidth, cropHeight
        );
      }

      resolve(canvas.toDataURL('image/jpeg', 0.9));
    };
    img.onerror = reject;
    img.src = base64Image;
  });
};
