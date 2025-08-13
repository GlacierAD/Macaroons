'use strict';

const gulp = require('gulp');
const less = require('gulp-less');
const concat = require('gulp-concat');
const cleanCSS = require('gulp-clean-css');

function fromLess () {
    return gulp.src(['./src/styles/style.less', './src/styles/adaptive.less'])
        .pipe(less())
        .pipe(concat('all.css'))
        .pipe(cleanCSS({compatibility: 'ie8'}))
        .pipe(gulp.dest('./dist/'))
}

exports.default = fromLess;

exports.watch = function() {
    gulp.watch(['./src/styles/style.less', './src/styles/adaptive.less'], gulp.series('default'));
}

