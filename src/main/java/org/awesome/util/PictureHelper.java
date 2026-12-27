package org.awesome.util;

import javax.imageio.ImageIO;
import javax.imageio.ImageReader;
import javax.imageio.stream.ImageInputStream;
import java.awt.Color;
import java.awt.Graphics2D;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Base64;
import java.util.Iterator;

public class PictureHelper {
    private static final int MAX_ENCODED_LENGTH = 2_000_000;
    private static final int MAX_SIZE = 1600;

    public static byte[] readPicture(String encoded) {
        if(encoded.isEmpty() || encoded.length() > MAX_ENCODED_LENGTH) {
            return null;
        }

        try {
            BufferedImage picture = decode(Base64.getDecoder().decode(encoded));

            return picture == null ? null : saveJpeg(picture);
        } catch(IOException | RuntimeException error) {
            return null;
        }
    }

    private static BufferedImage decode(byte[] bytes) throws IOException {
        try(ImageInputStream input = ImageIO.createImageInputStream(new ByteArrayInputStream(bytes))) {
            Iterator<ImageReader> readers = ImageIO.getImageReaders(input);
            if(!readers.hasNext()) {
                return null;
            }

            ImageReader reader = readers.next();
            try {
                reader.setInput(input);

                return reader.getWidth(0) > MAX_SIZE || reader.getHeight(0) > MAX_SIZE ? null : reader.read(0);
            } finally {
                reader.dispose();
            }
        }
    }

    private static byte[] saveJpeg(BufferedImage picture) throws IOException {
        BufferedImage copy = new BufferedImage(picture.getWidth(), picture.getHeight(), BufferedImage.TYPE_INT_RGB);
        Graphics2D graphics = copy.createGraphics();
        graphics.drawImage(picture, 0, 0, Color.WHITE, null);
        graphics.dispose();

        ByteArrayOutputStream output = new ByteArrayOutputStream();
        ImageIO.write(copy, "jpg", output);

        return output.toByteArray();
    }
}
