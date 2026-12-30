package org.awesome.routes.blog;

import org.awesome.database.operations.BlogOperations;
import org.awesome.game.world.GameWorld;
import org.springframework.http.CacheControl;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.Duration;

@RestController
@RequestMapping("/api/blog")
public class BlogController {
    private static final int POST_LIMIT = 10;

    @GetMapping
    public ResponseEntity<?> getPosts(@RequestParam(defaultValue = "2147483647") int before, @RequestParam(defaultValue = "modern") String world) {
        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(BlogOperations.getPosts(GameWorld.fromName(world).getSchema(), before, POST_LIMIT));
    }

    @GetMapping("/{id}/picture")
    public ResponseEntity<?> getPicture(@PathVariable int id, @RequestParam(defaultValue = "modern") String world) {
        byte[] picture = BlogOperations.getPicture(GameWorld.fromName(world).getSchema(), id);
        if(picture == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok().contentType(MediaType.IMAGE_JPEG).cacheControl(CacheControl.maxAge(Duration.ofDays(1))).body(picture);
    }
}
