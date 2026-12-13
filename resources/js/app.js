/**
 * First we will load all of this project's JavaScript dependencies which
 * includes Vue and other libraries. It is a great starting point when
 * building robust, powerful web applications using Vue and Laravel.
 */

import * as Vue from 'vue';
import ExampleComponent from './components/ExampleComponent.vue';

require('./bootstrap');

window.Vue = Vue;

const root = document.getElementById('app');

if (root) {
    const app = Vue.createApp({});
    app.component('example-component', ExampleComponent);
    app.mount(root);
}
