package org.awesome.email;

import org.awesome.game.world.GameWorld;
import org.awesome.util.JsonUtil;
import org.springframework.web.util.HtmlUtils;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Base64;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

public class EmailTemplate {
    private static final Path TEMPLATES = JsonUtil.GAME_DATA.resolve("emails");
    private static final Pattern IMAGE = Pattern.compile("cid:([\\w-]+\\.\\w+)");
    private static final Pattern TITLE = Pattern.compile("<title>(.*?)</title>");

    public static String fillIn(GameWorld world, String fileName, Map<String, String> values) throws IOException {
        String text = Files.readString(TEMPLATES.resolve(world.getSchema()).resolve(fileName));
        for(Map.Entry<String, String> entry : values.entrySet()) {
            String value = fileName.endsWith(".html") ? HtmlUtils.htmlEscape(entry.getValue()) : entry.getValue();
            text = text.replace("{{" + entry.getKey() + "}}", value);
        }

        return text;
    }

    public static String createPage(GameWorld world, String fileName, Map<String, String> values) throws IOException {
        String page = fillIn(world, fileName, values);
        for(String image : getImages(page)) {
            byte[] bytes = Files.readAllBytes(getImage(world, image));
            page = page.replace("cid:" + image, "data:image;base64," + Base64.getEncoder().encodeToString(bytes));
        }

        return page;
    }

    public static String getTitle(String html) {
        Matcher title = TITLE.matcher(html);

        return title.find() ? HtmlUtils.htmlUnescape(title.group(1)) : "";
    }

    public static Set<String> getImages(String html) {
        return IMAGE.matcher(html).results().map(image -> image.group(1)).collect(Collectors.toSet());
    }

    public static Path getImage(GameWorld world, String fileName) {
        return TEMPLATES.resolve(world.getSchema()).resolve("images").resolve(fileName);
    }
}
