# WordPress Migration Guide for ShikhoTech Academy

This guide explains how to migrate your ShikhoTech Academy React application to your existing WordPress domain.

## Option 1: WordPress Theme Integration (Recommended)

### Step 1: Export Static Files
Build your React application:
```bash
npm run build
```

This creates a `dist` folder with:
- `index.html`
- `assets/` folder (CSS and JS files)

### Step 2: Create Custom WordPress Theme

1. **Create Theme Directory:**
   - Navigate to: `wp-content/themes/`
   - Create new folder: `shikhotech-theme/`

2. **Create Required Files:**

**style.css** (theme header):
```css
/*
Theme Name: ShikhoTech Academy
Theme URI: https://shikhoacademy.com
Description: Custom theme for ShikhoTech Academy
Version: 1.0
Author: Your Name
*/
```

**functions.php**:
```php
<?php
function shikhotech_enqueue_assets() {
    // Enqueue your built CSS
    wp_enqueue_style('shikhotech-main', get_template_directory_uri() . '/assets/index.css');

    // Enqueue your built JS
    wp_enqueue_script('shikhotech-main', get_template_directory_uri() . '/assets/index.js', array(), '1.0', true);
}
add_action('wp_enqueue_scripts', 'shikhotech_enqueue_assets');
?>
```

**index.php**:
```php
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php bloginfo('name'); ?></title>
    <?php wp_head(); ?>
</head>
<body>
    <div id="root"></div>
    <?php wp_footer(); ?>
</body>
</html>
```

3. **Copy Assets:**
   - Copy everything from `dist/assets/` to `wp-content/themes/shikhotech-theme/assets/`

4. **Activate Theme:**
   - Go to WordPress Admin > Appearance > Themes
   - Activate "ShikhoTech Academy" theme

---

## Option 2: Subdomain/Subdirectory Hosting

### Deploy React App Separately

1. **Upload to Subdirectory:**
   - Create folder: `public_html/app/`
   - Upload all files from `dist/` folder
   - Access via: `https://shikhoacademy.com/app/`

2. **Configure .htaccess for SPA Routing:**
   Create `.htaccess` in the `app/` directory:
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /app/
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /app/index.html [L]
   </IfModule>
   ```

3. **Link from WordPress:**
   - Update WordPress menu to point to `/app/` subdirectory
   - Use WordPress only for blog and contact page

---

## Option 3: Replace WordPress Entirely

### Full Static Site Deployment

1. **Backup WordPress:**
   - Backup database and files
   - Export any content you want to keep

2. **Upload React Build:**
   - Upload contents of `dist/` to `public_html/`
   - Ensure `index.html` is in root

3. **Configure .htaccess:**
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

4. **Handle Contact Page:**
   - Contact page already redirects to `shikhoacademy.com/contract`
   - You can keep WordPress running in `/wp/` subdirectory just for the contact form

---

## Option 4: Headless WordPress (Advanced)

Keep WordPress as backend, use React for frontend:

1. **Install WPGraphQL or REST API plugin**
2. **Modify React app to fetch from WordPress API**
3. **Deploy React app as static site**

---

## Recommended Approach for Your Use Case

Based on your setup (existing WordPress domain):

### Hybrid Approach:
1. **Deploy React App to `/app/` or root**
2. **Keep WordPress for Contact Form** at `/contract/`
3. **Update DNS/Routing** as needed

### Quick Steps:
```bash
# 1. Build your React app
npm run build

# 2. Upload dist/ contents to your hosting
# Via FTP or hosting panel file manager
# Upload to: public_html/ (for root) or public_html/app/ (for subdirectory)

# 3. Add .htaccess file for routing

# 4. Update any WordPress links to point to new structure
```

---

## Important Notes:

- **Contact Page:** Already configured to redirect to `shikhoacademy.com/contract`
- **SEO:** Consider adding meta tags and sitemap
- **Analytics:** Add Google Analytics or similar
- **SSL:** Ensure HTTPS is enabled on your domain
- **Performance:** Consider CDN for assets

---

## File Structure After Deployment:

```
public_html/
├── index.html              (React app)
├── assets/
│   ├── index-xxx.css
│   └── index-xxx.js
├── contract/               (WordPress contact page)
│   └── index.php
└── .htaccess              (SPA routing)
```

---

## Need Help?

If you encounter issues:
1. Check .htaccess configuration
2. Verify file permissions (755 for directories, 644 for files)
3. Clear browser cache
4. Check hosting panel error logs

For WordPress hosting platforms like Bluehost, HostGator, or SiteGround, you can also use their file manager to upload and manage files.
