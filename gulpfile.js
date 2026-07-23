const { src, dest, watch, series, parallel } = require('gulp');
const scss = require('gulp-sass')(require('sass'));
const autoprefixer = require('gulp-autoprefixer').default; // <-- Додали .default сюди
const cleanCSS = require('gulp-clean-css');
const browserSync = require('browser-sync').create();

// 1. Компіляція SCSS у CSS, додавання префіксів та мінімізація
function styles() {
  return src('src/scss/styles.scss')
    .pipe(scss({ outputStyle: 'expanded' }).on('error', scss.logError))
    .pipe(autoprefixer({
      overrideBrowserslist: ['last 10 versions'],
      grid: true
    }))
    .pipe(cleanCSS())
    .pipe(dest('dist/css'))
    .pipe(browserSync.stream());
}

// 2. Копіювання HTML-файлів до папки dist
function html() {
  return src('src/*.html')
    .pipe(dest('dist'))
    .pipe(browserSync.stream());
}

// 3. Копіювання картинок
function images() {
  return src('src/images/**/*', { encoding: false })
    .pipe(dest('dist/images'));
}

// 4. Запуск локального сервера
function server() {
  browserSync.init({
    server: {
      baseDir: 'dist/'
    }
  });
}

// 5. Відстеження змін у файлах (Live Reload)
function watching() {
  watch(['src/scss/**/*.scss'], styles);
  watch(['src/*.html'], html);
  watch(['src/images/**/*'], images);
}

exports.styles = styles;
exports.html = html;
exports.images = images;

// Запуск проєкту однією командою `gulp`
exports.default = series(
  parallel(styles, html, images),
  parallel(server, watching)
);