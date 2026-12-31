import { useState, useEffect, useRef } from "react";

import { scrollToTop, useViewFocus } from "./a11y.jsx";

const B = { pri:"#A84A30", sec:"#D4856A", acc:"#5C5470", bg:"#FAF6F2", tx:"#3A2018", txm:"#6B5B52", txl:"#766459", ln:"#8C7766", accL:"#EEEDF5", wh:"#FFFFFF", fill:"#F5E8E1", accent:"#2C6E6A", accentL:"#E0EFED", accentD:"#1A4A47" };
const F = "'Outfit', sans-serif";
const H = "'Cormorant Garamond', serif";
const LOGO = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1100" zoomAndPan="magnify" viewBox="0 0 824.88 374.999991" height="500" preserveAspectRatio="xMidYMid meet" version="1.0"><defs><g/><clipPath id="dba78cb9cf"><rect x="0" width="325" y="0" height="87"/></clipPath></defs><g fill="#3A2018" fill-opacity="1"><g transform="translate(43.97147, 207.372096)"><g><path d="M 63.203125 9.125 C 60.898438 10.6875 58.613281 11.972656 56.34375 12.984375 C 54.082031 13.992188 51.5 14.5 48.59375 14.5 C 46.351562 14.5 44.269531 14.144531 42.34375 13.4375 C 40.414062 12.726562 38.539062 11.832031 36.71875 10.75 C 34.894531 9.664062 33.085938 8.5 31.296875 7.25 C 29.503906 6 27.644531 4.832031 25.71875 3.75 C 23.789062 2.664062 21.707031 1.769531 19.46875 1.0625 C 17.238281 0.351562 14.804688 0 12.171875 0 L 3.34375 0 C 4.90625 -0.332031 5.9375 -1.160156 6.4375 -2.484375 C 6.945312 -3.804688 7.203125 -5.140625 7.203125 -6.484375 L 7.203125 -43.625 C 7.203125 -44.96875 6.929688 -46.234375 6.390625 -47.421875 C 5.847656 -48.609375 4.832031 -49.367188 3.34375 -49.703125 L 16.9375 -49.703125 C 15.519531 -49.367188 14.539062 -48.609375 14 -47.421875 C 13.457031 -46.234375 13.1875 -44.96875 13.1875 -43.625 L 13.1875 -0.90625 C 16.632812 -0.769531 19.976562 -0.078125 23.21875 1.171875 C 26.46875 2.421875 29.664062 3.785156 32.8125 5.265625 C 35.957031 6.753906 39.132812 8.09375 42.34375 9.28125 C 45.5625 10.46875 48.859375 11.0625 52.234375 11.0625 C 54.203125 11.0625 56.03125 10.875 57.71875 10.5 C 59.40625 10.125 61.128906 9.5 62.890625 8.625 Z M 63.203125 9.125 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(64.460622, 207.372096)"><g><path d="M 53.765625 -24.859375 C 53.765625 -21.398438 53.101562 -18.148438 51.78125 -15.109375 C 50.46875 -12.066406 48.675781 -9.410156 46.40625 -7.140625 C 44.144531 -4.878906 41.488281 -3.085938 38.4375 -1.765625 C 35.394531 -0.453125 32.148438 0.203125 28.703125 0.203125 C 25.253906 0.203125 22.007812 -0.453125 18.96875 -1.765625 C 15.925781 -3.085938 13.269531 -4.878906 11 -7.140625 C 8.738281 -9.410156 6.945312 -12.066406 5.625 -15.109375 C 4.3125 -18.148438 3.65625 -21.398438 3.65625 -24.859375 C 3.65625 -28.304688 4.3125 -31.550781 5.625 -34.59375 C 6.945312 -37.632812 8.738281 -40.285156 11 -42.546875 C 13.269531 -44.816406 15.925781 -46.609375 18.96875 -47.921875 C 22.007812 -49.242188 25.253906 -49.90625 28.703125 -49.90625 C 32.148438 -49.90625 35.394531 -49.242188 38.4375 -47.921875 C 41.488281 -46.609375 44.144531 -44.816406 46.40625 -42.546875 C 48.675781 -40.285156 50.46875 -37.632812 51.78125 -34.59375 C 53.101562 -31.550781 53.765625 -28.304688 53.765625 -24.859375 Z M 10.65625 -26.0625 C 10.65625 -23.425781 11.09375 -20.601562 11.96875 -17.59375 C 12.84375 -14.582031 14.109375 -11.8125 15.765625 -9.28125 C 17.429688 -6.75 19.460938 -4.648438 21.859375 -2.984375 C 24.253906 -1.328125 26.976562 -0.5 30.03125 -0.5 C 32.863281 -0.5 35.363281 -1.242188 37.53125 -2.734375 C 39.695312 -4.222656 41.488281 -6.117188 42.90625 -8.421875 C 44.320312 -10.722656 45.382812 -13.222656 46.09375 -15.921875 C 46.8125 -18.628906 47.171875 -21.203125 47.171875 -23.640625 C 47.171875 -26.410156 46.742188 -29.28125 45.890625 -32.25 C 45.046875 -35.226562 43.78125 -37.96875 42.09375 -40.46875 C 40.40625 -42.976562 38.359375 -45.039062 35.953125 -46.65625 C 33.554688 -48.28125 30.769531 -49.09375 27.59375 -49.09375 C 24.75 -49.09375 22.28125 -48.347656 20.1875 -46.859375 C 18.09375 -45.367188 16.332031 -43.472656 14.90625 -41.171875 C 13.488281 -38.878906 12.425781 -36.394531 11.71875 -33.71875 C 11.007812 -31.050781 10.65625 -28.5 10.65625 -26.0625 Z M 10.65625 -26.0625 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(110.916314, 207.372096)"><g><path d="M 50.921875 -49.703125 C 49.296875 -49.160156 47.992188 -48.414062 47.015625 -47.46875 C 46.035156 -46.519531 45.238281 -45.269531 44.625 -43.71875 L 26.671875 0 L 8.515625 -43.21875 C 7.972656 -44.363281 7.3125 -45.59375 6.53125 -46.90625 C 5.757812 -48.226562 4.765625 -49.160156 3.546875 -49.703125 L 17.65625 -49.703125 C 16.769531 -49.367188 16.070312 -48.757812 15.5625 -47.875 C 15.0625 -47 14.8125 -46.085938 14.8125 -45.140625 C 14.8125 -44.796875 15.128906 -43.742188 15.765625 -41.984375 C 16.410156 -40.234375 17.222656 -38.140625 18.203125 -35.703125 C 19.179688 -33.265625 20.265625 -30.644531 21.453125 -27.84375 C 22.640625 -25.039062 23.789062 -22.367188 24.90625 -19.828125 C 26.019531 -17.296875 27 -15.046875 27.84375 -13.078125 C 28.6875 -11.117188 29.242188 -9.800781 29.515625 -9.125 C 29.859375 -9.9375 30.453125 -11.335938 31.296875 -13.328125 C 32.140625 -15.328125 33.101562 -17.628906 34.1875 -20.234375 C 35.269531 -22.835938 36.398438 -25.554688 37.578125 -28.390625 C 38.765625 -31.234375 39.847656 -33.875 40.828125 -36.3125 C 41.804688 -38.75 42.617188 -40.828125 43.265625 -42.546875 C 43.910156 -44.273438 44.234375 -45.304688 44.234375 -45.640625 C 44.234375 -46.660156 43.828125 -47.539062 43.015625 -48.28125 C 42.203125 -49.03125 41.320312 -49.503906 40.375 -49.703125 Z M 50.921875 -49.703125 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(160.821452, 207.372096)"><g><path d="M 23.03125 -0.8125 C 26.207031 -0.8125 29.316406 -1.554688 32.359375 -3.046875 C 35.398438 -4.535156 37.695312 -6.734375 39.25 -9.640625 L 36.921875 0 L 3.546875 0 C 5.035156 -0.46875 6.015625 -1.328125 6.484375 -2.578125 C 6.960938 -3.835938 7.203125 -5.140625 7.203125 -6.484375 L 7.203125 -43.515625 C 7.203125 -44.867188 6.960938 -46.132812 6.484375 -47.3125 C 6.015625 -48.5 5.035156 -49.296875 3.546875 -49.703125 L 36.21875 -49.703125 L 38.234375 -40.171875 C 36.679688 -43.140625 34.601562 -45.332031 32 -46.75 C 29.394531 -48.175781 26.4375 -48.890625 23.125 -48.890625 L 13.390625 -48.890625 L 13.390625 -25.65625 L 19.671875 -25.65625 C 21.503906 -25.65625 23.195312 -26.046875 24.75 -26.828125 C 26.300781 -27.609375 27.347656 -28.976562 27.890625 -30.9375 L 27.890625 -19.78125 C 27.347656 -21.738281 26.300781 -23.070312 24.75 -23.78125 C 23.195312 -24.5 21.503906 -24.859375 19.671875 -24.859375 L 13.390625 -24.859375 L 13.390625 -0.8125 Z M 23.03125 -0.8125 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(199.163067, 207.372096)"><g><path d="M 63.203125 9.125 C 60.898438 10.6875 58.613281 11.972656 56.34375 12.984375 C 54.082031 13.992188 51.5 14.5 48.59375 14.5 C 46.351562 14.5 44.269531 14.144531 42.34375 13.4375 C 40.414062 12.726562 38.539062 11.832031 36.71875 10.75 C 34.894531 9.664062 33.085938 8.5 31.296875 7.25 C 29.503906 6 27.644531 4.832031 25.71875 3.75 C 23.789062 2.664062 21.707031 1.769531 19.46875 1.0625 C 17.238281 0.351562 14.804688 0 12.171875 0 L 3.34375 0 C 4.90625 -0.332031 5.9375 -1.160156 6.4375 -2.484375 C 6.945312 -3.804688 7.203125 -5.140625 7.203125 -6.484375 L 7.203125 -43.625 C 7.203125 -44.96875 6.929688 -46.234375 6.390625 -47.421875 C 5.847656 -48.609375 4.832031 -49.367188 3.34375 -49.703125 L 16.9375 -49.703125 C 15.519531 -49.367188 14.539062 -48.609375 14 -47.421875 C 13.457031 -46.234375 13.1875 -44.96875 13.1875 -43.625 L 13.1875 -0.90625 C 16.632812 -0.769531 19.976562 -0.078125 23.21875 1.171875 C 26.46875 2.421875 29.664062 3.785156 32.8125 5.265625 C 35.957031 6.753906 39.132812 8.09375 42.34375 9.28125 C 45.5625 10.46875 48.859375 11.0625 52.234375 11.0625 C 54.203125 11.0625 56.03125 10.875 57.71875 10.5 C 59.40625 10.125 61.128906 9.5 62.890625 8.625 Z M 63.203125 9.125 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(219.652219, 207.372096)"><g><path d="M 10.546875 -4.671875 C 10.546875 -3.378906 10.914062 -2.359375 11.65625 -1.609375 C 12.40625 -0.867188 13.351562 -0.332031 14.5 0 L 3.65625 0 C 4.875 -0.40625 6.019531 -1.148438 7.09375 -2.234375 C 8.175781 -3.316406 8.957031 -4.5 9.4375 -5.78125 L 26.671875 -50.3125 L 44.03125 -5.78125 C 44.5625 -4.5625 45.25 -3.394531 46.09375 -2.28125 C 46.945312 -1.164062 48.015625 -0.40625 49.296875 0 L 34.6875 0 C 35.570312 -0.269531 36.300781 -0.859375 36.875 -1.765625 C 37.445312 -2.679688 37.734375 -3.546875 37.734375 -4.359375 C 37.734375 -4.898438 37.492188 -5.847656 37.015625 -7.203125 C 36.546875 -8.554688 36.003906 -10.007812 35.390625 -11.5625 C 34.785156 -13.113281 34.195312 -14.597656 33.625 -16.015625 C 33.050781 -17.441406 32.628906 -18.492188 32.359375 -19.171875 L 15.625 -19.171875 C 15.351562 -18.492188 14.945312 -17.492188 14.40625 -16.171875 C 13.863281 -14.859375 13.304688 -13.472656 12.734375 -12.015625 C 12.160156 -10.566406 11.648438 -9.164062 11.203125 -7.8125 C 10.765625 -6.457031 10.546875 -5.410156 10.546875 -4.671875 Z M 15.828125 -19.984375 L 31.953125 -19.984375 L 23.9375 -40.875 Z M 15.828125 -19.984375 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(264.586698, 207.372096)"><g><path d="M 13.390625 -6.296875 C 13.390625 -4.941406 13.660156 -3.671875 14.203125 -2.484375 C 14.742188 -1.296875 15.691406 -0.46875 17.046875 0 L 3.65625 0 C 5.070312 -0.46875 6.015625 -1.328125 6.484375 -2.578125 C 6.960938 -3.835938 7.203125 -5.140625 7.203125 -6.484375 L 7.203125 -43.515625 C 7.203125 -44.867188 6.960938 -46.132812 6.484375 -47.3125 C 6.015625 -48.5 5.070312 -49.296875 3.65625 -49.703125 L 20.890625 -49.703125 C 23.328125 -49.703125 25.710938 -49.429688 28.046875 -48.890625 C 30.378906 -48.347656 32.457031 -47.484375 34.28125 -46.296875 C 36.113281 -45.117188 37.585938 -43.566406 38.703125 -41.640625 C 39.816406 -39.710938 40.375 -37.363281 40.375 -34.59375 C 40.375 -30.601562 39.171875 -27.351562 36.765625 -24.84375 C 34.367188 -22.34375 31.3125 -20.65625 27.59375 -19.78125 L 36.828125 -4.875 C 37.566406 -3.789062 38.441406 -2.804688 39.453125 -1.921875 C 40.472656 -1.046875 41.554688 -0.40625 42.703125 0 L 33.265625 0 L 21.203125 -19.578125 L 13.390625 -19.578125 Z M 13.390625 -20.28125 L 20.28125 -20.28125 C 24.539062 -20.28125 27.90625 -21.597656 30.375 -24.234375 C 32.84375 -26.878906 34.078125 -30.332031 34.078125 -34.59375 C 34.078125 -39.050781 32.894531 -42.546875 30.53125 -45.078125 C 28.164062 -47.617188 24.75 -48.890625 20.28125 -48.890625 L 13.390625 -48.890625 Z M 13.390625 -20.28125 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(306.478521, 207.372096)"><g><path d="M 13.390625 -6.484375 C 13.390625 -5.140625 13.625 -3.835938 14.09375 -2.578125 C 14.570312 -1.328125 15.519531 -0.46875 16.9375 0 L 3.546875 0 C 5.035156 -0.46875 6.015625 -1.3125 6.484375 -2.53125 C 6.960938 -3.75 7.203125 -5.066406 7.203125 -6.484375 L 7.203125 -43.515625 C 7.203125 -44.867188 6.960938 -46.117188 6.484375 -47.265625 C 6.015625 -48.421875 5.035156 -49.234375 3.546875 -49.703125 L 16.9375 -49.703125 C 15.519531 -49.234375 14.570312 -48.421875 14.09375 -47.265625 C 13.625 -46.117188 13.390625 -44.867188 13.390625 -43.515625 Z M 13.390625 -6.484375 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(322.504577, 207.372096)"><g><path d="M 47.375 -7.203125 C 46.21875 -6.191406 44.894531 -5.242188 43.40625 -4.359375 C 41.925781 -3.484375 40.375 -2.707031 38.75 -2.03125 C 37.125 -1.351562 35.484375 -0.8125 33.828125 -0.40625 C 32.171875 0 30.566406 0.203125 29.015625 0.203125 C 25.492188 0.203125 22.175781 -0.4375 19.0625 -1.71875 C 15.957031 -3.007812 13.253906 -4.769531 10.953125 -7 C 8.648438 -9.226562 6.835938 -11.863281 5.515625 -14.90625 C 4.203125 -17.945312 3.546875 -21.265625 3.546875 -24.859375 C 3.546875 -28.441406 4.203125 -31.753906 5.515625 -34.796875 C 6.835938 -37.835938 8.648438 -40.472656 10.953125 -42.703125 C 13.253906 -44.929688 15.957031 -46.6875 19.0625 -47.96875 C 22.175781 -49.257812 25.492188 -49.90625 29.015625 -49.90625 C 31.785156 -49.90625 34.65625 -49.550781 37.625 -48.84375 C 40.601562 -48.132812 43.175781 -46.898438 45.34375 -45.140625 L 45.34375 -37.03125 C 44.332031 -38.445312 43.164062 -39.863281 41.84375 -41.28125 C 40.519531 -42.707031 39.097656 -43.992188 37.578125 -45.140625 C 36.054688 -46.285156 34.414062 -47.210938 32.65625 -47.921875 C 30.90625 -48.640625 29.113281 -49 27.28125 -49 C 24.375 -49 21.875 -48.300781 19.78125 -46.90625 C 17.6875 -45.519531 15.945312 -43.757812 14.5625 -41.625 C 13.175781 -39.5 12.160156 -37.117188 11.515625 -34.484375 C 10.867188 -31.847656 10.546875 -29.28125 10.546875 -26.78125 C 10.546875 -24.007812 10.914062 -21.082031 11.65625 -18 C 12.40625 -14.925781 13.554688 -12.117188 15.109375 -9.578125 C 16.671875 -7.046875 18.648438 -4.953125 21.046875 -3.296875 C 23.453125 -1.640625 26.3125 -0.8125 29.625 -0.8125 C 31.507812 -0.8125 33.28125 -1.164062 34.9375 -1.875 C 36.601562 -2.582031 38.128906 -3.507812 39.515625 -4.65625 C 40.898438 -5.8125 42.148438 -7.132812 43.265625 -8.625 C 44.378906 -10.113281 45.34375 -11.632812 46.15625 -13.1875 Z M 47.375 -7.203125 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(369.06237, 207.372096)"><g><path d="M 23.03125 -0.8125 C 26.207031 -0.8125 29.316406 -1.554688 32.359375 -3.046875 C 35.398438 -4.535156 37.695312 -6.734375 39.25 -9.640625 L 36.921875 0 L 3.546875 0 C 5.035156 -0.46875 6.015625 -1.328125 6.484375 -2.578125 C 6.960938 -3.835938 7.203125 -5.140625 7.203125 -6.484375 L 7.203125 -43.515625 C 7.203125 -44.867188 6.960938 -46.132812 6.484375 -47.3125 C 6.015625 -48.5 5.035156 -49.296875 3.546875 -49.703125 L 36.21875 -49.703125 L 38.234375 -40.171875 C 36.679688 -43.140625 34.601562 -45.332031 32 -46.75 C 29.394531 -48.175781 26.4375 -48.890625 23.125 -48.890625 L 13.390625 -48.890625 L 13.390625 -25.65625 L 19.671875 -25.65625 C 21.503906 -25.65625 23.195312 -26.046875 24.75 -26.828125 C 26.300781 -27.609375 27.347656 -28.976562 27.890625 -30.9375 L 27.890625 -19.78125 C 27.347656 -21.738281 26.300781 -23.070312 24.75 -23.78125 C 23.195312 -24.5 21.503906 -24.859375 19.671875 -24.859375 L 13.390625 -24.859375 L 13.390625 -0.8125 Z M 23.03125 -0.8125 "/></g></g></g><g transform="matrix(1, 0, 0, 1, 465, 144)"><g clip-path="url(#dba78cb9cf)"><g fill="#3A2018" fill-opacity="1"><g transform="translate(55.929985, 33.95204)"><g><path d="M 5.578125 -9.140625 L 5.578125 0 L 3.015625 0 L 3.015625 -21.96875 L 9.046875 -21.96875 C 11.742188 -21.96875 13.734375 -21.453125 15.015625 -20.421875 C 16.304688 -19.390625 16.953125 -17.835938 16.953125 -15.765625 C 16.953125 -12.859375 15.476562 -10.894531 12.53125 -9.875 L 18.5 0 L 15.484375 0 L 10.15625 -9.140625 Z M 5.578125 -11.328125 L 9.078125 -11.328125 C 10.878906 -11.328125 12.203125 -11.6875 13.046875 -12.40625 C 13.890625 -13.125 14.3125 -14.195312 14.3125 -15.625 C 14.3125 -17.082031 13.878906 -18.128906 13.015625 -18.765625 C 12.160156 -19.410156 10.785156 -19.734375 8.890625 -19.734375 L 5.578125 -19.734375 Z M 5.578125 -11.328125 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(81.10696, 33.95204)"><g><path d="M 15.265625 0 L 3.015625 0 L 3.015625 -21.96875 L 15.265625 -21.96875 L 15.265625 -19.703125 L 5.578125 -19.703125 L 5.578125 -12.625 L 14.6875 -12.625 L 14.6875 -10.375 L 5.578125 -10.375 L 5.578125 -2.28125 L 15.265625 -2.28125 Z M 15.265625 0 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(104.375852, 33.95204)"><g><path d="M 12.6875 -11.515625 L 20.15625 -11.515625 L 20.15625 -0.828125 C 18.988281 -0.453125 17.800781 -0.171875 16.59375 0.015625 C 15.394531 0.203125 14.007812 0.296875 12.4375 0.296875 C 9.101562 0.296875 6.507812 -0.691406 4.65625 -2.671875 C 2.800781 -4.648438 1.875 -7.421875 1.875 -10.984375 C 1.875 -13.265625 2.332031 -15.265625 3.25 -16.984375 C 4.164062 -18.703125 5.484375 -20.015625 7.203125 -20.921875 C 8.929688 -21.835938 10.953125 -22.296875 13.265625 -22.296875 C 15.609375 -22.296875 17.796875 -21.863281 19.828125 -21 L 18.828125 -18.75 C 16.847656 -19.582031 14.941406 -20 13.109375 -20 C 10.429688 -20 8.335938 -19.203125 6.828125 -17.609375 C 5.328125 -16.015625 4.578125 -13.804688 4.578125 -10.984375 C 4.578125 -8.015625 5.300781 -5.765625 6.75 -4.234375 C 8.195312 -2.703125 10.328125 -1.9375 13.140625 -1.9375 C 14.660156 -1.9375 16.144531 -2.113281 17.59375 -2.46875 L 17.59375 -9.234375 L 12.6875 -9.234375 Z M 12.6875 -11.515625 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(132.933291, 33.95204)"><g><path d="M 19.609375 -21.96875 L 19.609375 -7.75 C 19.609375 -5.25 18.851562 -3.28125 17.34375 -1.84375 C 15.832031 -0.414062 13.753906 0.296875 11.109375 0.296875 C 8.460938 0.296875 6.414062 -0.421875 4.96875 -1.859375 C 3.519531 -3.304688 2.796875 -5.289062 2.796875 -7.8125 L 2.796875 -21.96875 L 5.34375 -21.96875 L 5.34375 -7.640625 C 5.34375 -5.804688 5.84375 -4.394531 6.84375 -3.40625 C 7.851562 -2.425781 9.328125 -1.9375 11.265625 -1.9375 C 13.117188 -1.9375 14.546875 -2.429688 15.546875 -3.421875 C 16.554688 -4.410156 17.0625 -5.828125 17.0625 -7.671875 L 17.0625 -21.96875 Z M 19.609375 -21.96875 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(161.490729, 33.95204)"><g><path d="M 3.015625 0 L 3.015625 -21.96875 L 5.578125 -21.96875 L 5.578125 -2.3125 L 15.265625 -2.3125 L 15.265625 0 Z M 3.015625 0 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(183.617776, 33.95204)"><g><path d="M 16.828125 0 L 14.09375 -6.984375 L 5.296875 -6.984375 L 2.578125 0 L 0 0 L 8.6875 -22.0625 L 10.84375 -22.0625 L 19.484375 0 Z M 13.296875 -9.28125 L 10.75 -16.09375 C 10.414062 -16.957031 10.070312 -18.015625 9.71875 -19.265625 C 9.5 -18.304688 9.1875 -17.25 8.78125 -16.09375 L 6.1875 -9.28125 Z M 13.296875 -9.28125 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(209.24548, 33.95204)"><g><path d="M 9.78125 0 L 7.234375 0 L 7.234375 -19.703125 L 0.265625 -19.703125 L 0.265625 -21.96875 L 16.75 -21.96875 L 16.75 -19.703125 L 9.78125 -19.703125 Z M 9.78125 0 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(232.424226, 33.95204)"><g><path d="M 15.265625 0 L 3.015625 0 L 3.015625 -21.96875 L 15.265625 -21.96875 L 15.265625 -19.703125 L 5.578125 -19.703125 L 5.578125 -12.625 L 14.6875 -12.625 L 14.6875 -10.375 L 5.578125 -10.375 L 5.578125 -2.28125 L 15.265625 -2.28125 Z M 15.265625 0 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(255.693117, 33.95204)"><g><path d="M 2.28125 -1.59375 C 2.28125 -2.257812 2.429688 -2.765625 2.734375 -3.109375 C 3.046875 -3.460938 3.488281 -3.640625 4.0625 -3.640625 C 4.644531 -3.640625 5.097656 -3.460938 5.421875 -3.109375 C 5.742188 -2.765625 5.90625 -2.257812 5.90625 -1.59375 C 5.90625 -0.9375 5.738281 -0.429688 5.40625 -0.078125 C 5.082031 0.265625 4.632812 0.4375 4.0625 0.4375 C 3.550781 0.4375 3.125 0.28125 2.78125 -0.03125 C 2.445312 -0.351562 2.28125 -0.875 2.28125 -1.59375 Z M 2.28125 -1.59375 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(2.036351, 76.917761)"><g><path d="M 5.578125 -9.140625 L 5.578125 0 L 3.015625 0 L 3.015625 -21.96875 L 9.046875 -21.96875 C 11.742188 -21.96875 13.734375 -21.453125 15.015625 -20.421875 C 16.304688 -19.390625 16.953125 -17.835938 16.953125 -15.765625 C 16.953125 -12.859375 15.476562 -10.894531 12.53125 -9.875 L 18.5 0 L 15.484375 0 L 10.15625 -9.140625 Z M 5.578125 -11.328125 L 9.078125 -11.328125 C 10.878906 -11.328125 12.203125 -11.6875 13.046875 -12.40625 C 13.890625 -13.125 14.3125 -14.195312 14.3125 -15.625 C 14.3125 -17.082031 13.878906 -18.128906 13.015625 -18.765625 C 12.160156 -19.410156 10.785156 -19.734375 8.890625 -19.734375 L 5.578125 -19.734375 Z M 5.578125 -11.328125 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(27.213326, 76.917761)"><g><path d="M 22.09375 -11.015625 C 22.09375 -7.492188 21.203125 -4.726562 19.421875 -2.71875 C 17.648438 -0.707031 15.179688 0.296875 12.015625 0.296875 C 8.773438 0.296875 6.273438 -0.691406 4.515625 -2.671875 C 2.753906 -4.648438 1.875 -7.441406 1.875 -11.046875 C 1.875 -14.617188 2.753906 -17.390625 4.515625 -19.359375 C 6.285156 -21.328125 8.789062 -22.3125 12.03125 -22.3125 C 15.1875 -22.3125 17.648438 -21.3125 19.421875 -19.3125 C 21.203125 -17.3125 22.09375 -14.546875 22.09375 -11.015625 Z M 4.578125 -11.015625 C 4.578125 -8.035156 5.210938 -5.773438 6.484375 -4.234375 C 7.753906 -2.703125 9.597656 -1.9375 12.015625 -1.9375 C 14.441406 -1.9375 16.273438 -2.703125 17.515625 -4.234375 C 18.765625 -5.765625 19.390625 -8.023438 19.390625 -11.015625 C 19.390625 -13.972656 18.769531 -16.210938 17.53125 -17.734375 C 16.289062 -19.265625 14.457031 -20.03125 12.03125 -20.03125 C 9.601562 -20.03125 7.753906 -19.257812 6.484375 -17.71875 C 5.210938 -16.1875 4.578125 -13.953125 4.578125 -11.015625 Z M 4.578125 -11.015625 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(57.333289, 76.917761)"><g><path d="M 22.09375 -11.015625 C 22.09375 -7.492188 21.203125 -4.726562 19.421875 -2.71875 C 17.648438 -0.707031 15.179688 0.296875 12.015625 0.296875 C 8.773438 0.296875 6.273438 -0.691406 4.515625 -2.671875 C 2.753906 -4.648438 1.875 -7.441406 1.875 -11.046875 C 1.875 -14.617188 2.753906 -17.390625 4.515625 -19.359375 C 6.285156 -21.328125 8.789062 -22.3125 12.03125 -22.3125 C 15.1875 -22.3125 17.648438 -21.3125 19.421875 -19.3125 C 21.203125 -17.3125 22.09375 -14.546875 22.09375 -11.015625 Z M 4.578125 -11.015625 C 4.578125 -8.035156 5.210938 -5.773438 6.484375 -4.234375 C 7.753906 -2.703125 9.597656 -1.9375 12.015625 -1.9375 C 14.441406 -1.9375 16.273438 -2.703125 17.515625 -4.234375 C 18.765625 -5.765625 19.390625 -8.023438 19.390625 -11.015625 C 19.390625 -13.972656 18.769531 -16.210938 17.53125 -17.734375 C 16.289062 -19.265625 14.457031 -20.03125 12.03125 -20.03125 C 9.601562 -20.03125 7.753906 -19.257812 6.484375 -17.71875 C 5.210938 -16.1875 4.578125 -13.953125 4.578125 -11.015625 Z M 4.578125 -11.015625 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(87.453253, 76.917761)"><g><path d="M 9.78125 0 L 7.234375 0 L 7.234375 -19.703125 L 0.265625 -19.703125 L 0.265625 -21.96875 L 16.75 -21.96875 L 16.75 -19.703125 L 9.78125 -19.703125 Z M 9.78125 0 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(110.631999, 76.917761)"><g><path d="M 2.28125 -1.59375 C 2.28125 -2.257812 2.429688 -2.765625 2.734375 -3.109375 C 3.046875 -3.460938 3.488281 -3.640625 4.0625 -3.640625 C 4.644531 -3.640625 5.097656 -3.460938 5.421875 -3.109375 C 5.742188 -2.765625 5.90625 -2.257812 5.90625 -1.59375 C 5.90625 -0.9375 5.738281 -0.429688 5.40625 -0.078125 C 5.082031 0.265625 4.632812 0.4375 4.0625 0.4375 C 3.550781 0.4375 3.125 0.28125 2.78125 -0.03125 C 2.445312 -0.351562 2.28125 -0.875 2.28125 -1.59375 Z M 2.28125 -1.59375 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(124.976469, 76.917761)"><g/></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(139.125625, 76.917761)"><g><path d="M 5.578125 -9.140625 L 5.578125 0 L 3.015625 0 L 3.015625 -21.96875 L 9.046875 -21.96875 C 11.742188 -21.96875 13.734375 -21.453125 15.015625 -20.421875 C 16.304688 -19.390625 16.953125 -17.835938 16.953125 -15.765625 C 16.953125 -12.859375 15.476562 -10.894531 12.53125 -9.875 L 18.5 0 L 15.484375 0 L 10.15625 -9.140625 Z M 5.578125 -11.328125 L 9.078125 -11.328125 C 10.878906 -11.328125 12.203125 -11.6875 13.046875 -12.40625 C 13.890625 -13.125 14.3125 -14.195312 14.3125 -15.625 C 14.3125 -17.082031 13.878906 -18.128906 13.015625 -18.765625 C 12.160156 -19.410156 10.785156 -19.734375 8.890625 -19.734375 L 5.578125 -19.734375 Z M 5.578125 -11.328125 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(164.3026, 76.917761)"><g><path d="M 15.265625 0 L 3.015625 0 L 3.015625 -21.96875 L 15.265625 -21.96875 L 15.265625 -19.703125 L 5.578125 -19.703125 L 5.578125 -12.625 L 14.6875 -12.625 L 14.6875 -10.375 L 5.578125 -10.375 L 5.578125 -2.28125 L 15.265625 -2.28125 Z M 15.265625 0 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(187.571492, 76.917761)"><g><path d="M 12.4375 -20 C 10.019531 -20 8.109375 -19.195312 6.703125 -17.59375 C 5.304688 -15.988281 4.609375 -13.785156 4.609375 -10.984375 C 4.609375 -8.109375 5.28125 -5.882812 6.625 -4.3125 C 7.976562 -2.75 9.90625 -1.96875 12.40625 -1.96875 C 13.9375 -1.96875 15.679688 -2.242188 17.640625 -2.796875 L 17.640625 -0.5625 C 16.117188 0.0078125 14.242188 0.296875 12.015625 0.296875 C 8.773438 0.296875 6.273438 -0.679688 4.515625 -2.640625 C 2.753906 -4.609375 1.875 -7.398438 1.875 -11.015625 C 1.875 -13.273438 2.296875 -15.257812 3.140625 -16.96875 C 3.992188 -18.675781 5.21875 -19.988281 6.8125 -20.90625 C 8.414062 -21.832031 10.296875 -22.296875 12.453125 -22.296875 C 14.765625 -22.296875 16.78125 -21.875 18.5 -21.03125 L 17.421875 -18.828125 C 15.753906 -19.609375 14.09375 -20 12.4375 -20 Z M 12.4375 -20 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(213.139099, 76.917761)"><g><path d="M 3.015625 0 L 3.015625 -21.96875 L 5.578125 -21.96875 L 5.578125 -2.3125 L 15.265625 -2.3125 L 15.265625 0 Z M 3.015625 0 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(235.266145, 76.917761)"><g><path d="M 16.828125 0 L 14.09375 -6.984375 L 5.296875 -6.984375 L 2.578125 0 L 0 0 L 8.6875 -22.0625 L 10.84375 -22.0625 L 19.484375 0 Z M 13.296875 -9.28125 L 10.75 -16.09375 C 10.414062 -16.957031 10.070312 -18.015625 9.71875 -19.265625 C 9.5 -18.304688 9.1875 -17.25 8.78125 -16.09375 L 6.1875 -9.28125 Z M 13.296875 -9.28125 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(260.893849, 76.917761)"><g><path d="M 3.015625 0 L 3.015625 -21.96875 L 5.578125 -21.96875 L 5.578125 0 Z M 3.015625 0 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(275.628951, 76.917761)"><g><path d="M 12.75 0 L 5.296875 -19.484375 L 5.171875 -19.484375 C 5.304688 -17.941406 5.375 -16.109375 5.375 -13.984375 L 5.375 0 L 3.015625 0 L 3.015625 -21.96875 L 6.875 -21.96875 L 13.828125 -3.84375 L 13.953125 -3.84375 L 20.96875 -21.96875 L 24.78125 -21.96875 L 24.78125 0 L 22.234375 0 L 22.234375 -14.15625 C 22.234375 -15.78125 22.300781 -17.546875 22.4375 -19.453125 L 22.3125 -19.453125 L 14.796875 0 Z M 12.75 0 "/></g></g></g><g fill="#3A2018" fill-opacity="1"><g transform="translate(309.565081, 76.917761)"><g><path d="M 2.28125 -1.59375 C 2.28125 -2.257812 2.429688 -2.765625 2.734375 -3.109375 C 3.046875 -3.460938 3.488281 -3.640625 4.0625 -3.640625 C 4.644531 -3.640625 5.097656 -3.460938 5.421875 -3.109375 C 5.742188 -2.765625 5.90625 -2.257812 5.90625 -1.59375 C 5.90625 -0.9375 5.738281 -0.429688 5.40625 -0.078125 C 5.082031 0.265625 4.632812 0.4375 4.0625 0.4375 C 3.550781 0.4375 3.125 0.28125 2.78125 -0.03125 C 2.445312 -0.351562 2.28125 -0.875 2.28125 -1.59375 Z M 2.28125 -1.59375 "/></g></g></g></g></g><path stroke-linecap="butt" transform="matrix(0.00000000130881, 0.749891, -0.749891, 0.00000000130881, 438.056207, 142.33078)" fill="none" stroke-linejoin="miter" d="M 0.00166885 0.502099 L 120.48274 0.5021 " stroke="#3A2018" stroke-width="1" stroke-opacity="1" stroke-miterlimit="4"/></svg>`;
const Logo = () => <div style={{width:400,maxWidth:"100%",margin:"0 auto",overflow:"hidden"}} role="img" aria-label="LoveLarice" dangerouslySetInnerHTML={{__html:LOGO.replace(/width="1100"/,'width="100%"').replace(/height="500"/,'').replace(/viewBox="0 0 824.88 374.999991"/,'viewBox="35 134 760 106"')}} />;

const STORE_KEY = "larice_ns_reset";
const getStore = () => { try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; } };
const setStore = (d) => localStorage.setItem(STORE_KEY, JSON.stringify(d));
const today = () => new Date().toISOString().slice(0,10);
const dayLabel = (d) => new Date(d+"T12:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"});

function getStreak(data) {
  const days = Object.keys(data.days||{}).filter(d => {
    const v = data.days[d];
    return v.morning || v.midday || v.evening;
  }).sort().reverse();
  if (!days.length) return 0;
  let streak = 0;
  let check = new Date();
  for (let i = 0; i < 60; i++) {
    const ds = check.toISOString().slice(0,10);
    if (days.includes(ds)) { streak++; check.setDate(check.getDate()-1); }
    else if (i === 0) { check.setDate(check.getDate()-1); }
    else break;
  }
  return streak;
}

function hasCheckedToday(data) {
  const d = data.days?.[today()];
  return d && (d.morning || d.midday || d.evening);
}

function getDay3Insight(data) {
  const labels = { morning:"mornings", midday:"middays", evening:"evenings" };
  const counts = { morning:0, midday:0, evening:0 };
  Object.values(data.days||{}).forEach(d => Object.keys(counts).forEach(k => { if (d[k]) counts[k]++; }));
  const top = Object.entries(counts).sort((a,b) => b[1]-a[1])[0][0];
  return `You return to regulation most reliably in the ${labels[top]}. Anchoring your practice there first makes the harder windows easier to reach.`;
}

const PRACTICES = [
  { id:"exhale", name:"Extended Exhale", when:"Racing thoughts, jaw tension, chest tightness, feeling wired",
    desc:"Breathe in for 4 counts through your nose. Breathe out for 6–8 counts through your mouth. Repeat 5–6 times.",
    science:"The extended exhale activates the parasympathetic branch through the vagus nerve. Making the exhale longer than the inhale shifts heart rate variability toward the relaxation response.",
    inCount:4, outCount:7, rounds:6 },
  { id:"sigh", name:"Physiological Sigh", when:"A sudden stressor, a moment of panic, the instant before you react",
    desc:"Two short inhales through the nose (the second tops off the lungs), followed by one long exhale through the mouth.",
    science:"The fastest known voluntary method for downregulating the stress response. The double inhale reinflates the alveoli, increasing surface area for CO₂ offloading during the long exhale.",
    steps:["First inhale (nose)","Second inhale (nose)","Long exhale (mouth)"], durations:[2,1.5,5], rounds:3 },
  { id:"ground", name:"Body Scan Grounding", when:"Numbness, disconnection, foggy thinking, going through the motions",
    desc:"Re-establish the body-brain connection through sensory input.",
    science:"Dorsal vagal shutdown is a state of disconnection from the body. Grounding provides concrete evidence that you are in a body, in a place, in the present moment.",
    steps:["Press your feet into the floor. Notice the pressure.","Squeeze your hands into fists and release. Notice the release.","Touch something with texture — your clothing, a rough surface, a cold glass.","Name five things you can see.","Name three things you can hear."] },
];

const SEVEN_DAY = [
  { time:"Morning", task:"5 extended exhale breaths + 2-minute body scan", note:"Before you check your phone. Signals your nervous system that the day begins from regulation.", practice:"exhale" },
  { time:"Midday", task:"1 physiological sigh + name your state", note:"At 2pm or whenever your energy dips. Builds interoceptive awareness.", practice:"sigh" },
  { time:"Evening", task:"5 exhale breaths + journal one sentence", note:"30 min before bed, no screens. Creates a closing signal for your stress cycle.", practice:"exhale" },
];

function Accordion({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{borderTop:`1px solid ${B.tx}12`}}>
      <button onClick={()=>setOpen(o=>!o)} aria-expanded={open} style={{display:"flex",width:"100%",justifyContent:"space-between",alignItems:"center",gap:12,padding:"20px 0",background:"none",border:"none",cursor:"pointer",fontFamily:F,textAlign:"left"}}>
        <span style={{fontFamily:H,fontSize:20,fontWeight:600,fontStyle:"italic",color:B.accent}}>{title}</span>
        <span aria-hidden="true" style={{color:B.accent,fontSize:22,fontWeight:400,lineHeight:1,minWidth:20,textAlign:"center"}}>{open?"−":"+"}</span>
      </button>
      {open && <div style={{paddingBottom:24,animation:"up .3s cubic-bezier(0.23,1,0.32,1) both"}}>{children}</div>}
    </div>
  );
}

function BreathTimer({ practice, onDone }) {
  const [phase, setPhase] = useState("ready");
  const [round, setRound] = useState(0);
  const [count, setCount] = useState(0);
  const [breathing, setBreathing] = useState("");
  const intervalRef = useRef(null);

  useEffect(() => { return () => { if(intervalRef.current) clearInterval(intervalRef.current); }; }, []);
  const boxRef = useRef(null);
  useEffect(() => { if (phase !== "ready") boxRef.current?.focus({ preventScroll: true }); }, [phase]);

  const startExhale = () => {
    setPhase("go"); setRound(1); setCount(practice.inCount); setBreathing("in");
    let currentCount = practice.inCount;
    let isIn = true;
    let currentRound = 1;
    intervalRef.current = setInterval(() => {
      currentCount--;
      if (currentCount <= 0) {
        if (isIn) { isIn = false; currentCount = practice.outCount; setBreathing("out"); setCount(practice.outCount); }
        else { currentRound++; if (currentRound > practice.rounds) { clearInterval(intervalRef.current); setPhase("done"); onDone(); return; }
          isIn = true; currentCount = practice.inCount; setBreathing("in"); setCount(practice.inCount); setRound(currentRound); }
      } else { setCount(currentCount); }
    }, 1000);
  };

  const startSigh = () => {
    setPhase("go"); setRound(1);
    let currentRound = 1;
    const runRound = (r) => {
      let stepIdx = 0;
      setBreathing(practice.steps[0]); setCount(Math.ceil(practice.durations[0]));
      let elapsed = 0;
      intervalRef.current = setInterval(() => {
        elapsed += 0.5;
        const dur = practice.durations[stepIdx];
        setCount(Math.max(0, Math.ceil(dur - elapsed)));
        if (elapsed >= dur) {
          stepIdx++;
          if (stepIdx >= practice.steps.length) {
            clearInterval(intervalRef.current);
            const nextR = r + 1;
            if (nextR > practice.rounds) { setPhase("done"); onDone(); return; }
            setRound(nextR);
            setTimeout(() => runRound(nextR), 800);
            return;
          }
          elapsed = 0; setBreathing(practice.steps[stepIdx]); setCount(Math.ceil(practice.durations[stepIdx]));
        }
      }, 500);
    };
    runRound(1);
  };

  if (phase === "ready") return (
    <button onClick={practice.id==="exhale"?startExhale:startSigh} style={{width:"100%",padding:"16px",fontSize:15,fontWeight:600,fontFamily:F,color:B.wh,background:B.accent,border:"none",borderRadius:8,cursor:"pointer",letterSpacing:.5,transition:"all .2s"}}
      onMouseEnter={e=>{e.target.style.background=B.accentD}} onMouseLeave={e=>{e.target.style.background=B.accent}}>Start practice</button>
  );

  if (phase === "done") return (
    <div ref={boxRef} tabIndex={-1} style={{textAlign:"center",padding:"24px 0"}}>
      <p style={{fontSize:18,fontWeight:600,color:B.accent,marginBottom:8}}>Practice complete</p>
      <p style={{fontSize:13,color:B.txm}}>Round {practice.rounds} of {practice.rounds}</p>
    </div>
  );

  const isExhale = practice.id==="exhale";
  const scale = breathing==="in" ? 1.15 : breathing==="out" ? 0.85 : 1;

  return (
    <div ref={boxRef} tabIndex={-1} style={{textAlign:"center",padding:"20px 0"}}>
      <p style={{fontSize:12,color:B.txl,letterSpacing:2,textTransform:"uppercase",fontWeight:600,marginBottom:20}}>Round {round} of {isExhale?practice.rounds:practice.rounds}</p>
      <div style={{width:120,height:120,borderRadius:"50%",border:`3px solid ${B.accent}`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px",transition:"transform 1s ease",transform:`scale(${scale})`}}>
        <span aria-hidden="true" style={{fontSize:36,fontWeight:600,color:B.accent}}>{count}</span>
      </div>
      <p style={{fontSize:16,fontWeight:500,color:B.tx}}>{isExhale ? (breathing==="in"?"Breathe in":"Breathe out") : breathing}</p>
    </div>
  );
}

export default function App() {
  const [data, setData] = useState(getStore);
  useEffect(() => {
    [['Cormorant+Garamond:wght@400;500;600;700','Cormorant'],['Outfit:wght@300;400;500;600;700','Outfit']].forEach(([fam,check])=>{
      if (!document.querySelector(`link[href*="${check}"]`)) {
        const link = document.createElement('link');
        link.href = `https://fonts.googleapis.com/css2?family=${fam}&display=swap`;
        link.rel = 'stylesheet';
        document.head.appendChild(link);
      }
    });
  }, []);
  const [view, setView] = useState("home");
  const [practiceId, setPracticeId] = useState(null);
  const [practiceFor, setPracticeFor] = useState(null);
  const ref = useRef(null);
  const [celebrate,setCelebrate]=useState(false);

  useEffect(() => { setStore(data); }, [data]);
  useEffect(() => { scrollToTop(ref); }, [view, practiceId]);
  useViewFocus(ref, view, practiceId);

  const streak = getStreak(data);
  const checked = hasCheckedToday(data);
  const todayData = data.days?.[today()] || { morning:false, midday:false, evening:false };
  const doneCount = SEVEN_DAY.filter(it=>todayData[it.time.toLowerCase()]).length;
  const _celebPrev = useRef(doneCount===3);
  useEffect(()=>{ const c=doneCount===3; if(c&&!_celebPrev.current){ setCelebrate(true); const t=setTimeout(()=>setCelebrate(false),700); _celebPrev.current=c; return ()=>clearTimeout(t);} _celebPrev.current=c; },[doneCount===3]);

  const toggleCheck = (period) => {
    const d = { ...data, days: { ...data.days, [today()]: { ...todayData, [period]: !todayData[period] } } };
    setData(d);
  };

  const startDay = () => {
    if (!data.startDate) setData({...data, startDate: today()});
  };

  const openPractice = (pid, forPeriod=null) => { setPracticeId(pid); setPracticeFor(forPeriod); setView("practice"); };
  const completePractice = () => {
    if (practiceFor) {
      const cur = data.days?.[today()] || {};
      if (!cur[practiceFor]) {
        const d = { ...data, days:{ ...data.days, [today()]:{ ...cur, [practiceFor]:true } } };
        if (!d.startDate) d.startDate = today();
        setData(d);
      }
    }
    setView("home"); setPracticeId(null); setPracticeFor(null);
  };

  const dayNum = () => {
    if (!data.startDate) return 0;
    const diff = Math.floor((new Date(today()+"T12:00:00") - new Date(data.startDate+"T12:00:00")) / 86400000);
    return Math.min(diff + 1, 7);
  };

  const css = { fontFamily:F, background:B.bg, minHeight:"100vh", color:B.tx, WebkitFontSmoothing:"antialiased" };
  const wrap = { maxWidth:500, margin:"0 auto", padding:"0 24px" };
  const Lbl = ({children}) => (
    <div style={{display:"flex",alignItems:"baseline",gap:12,marginBottom:18}}>
      <span style={{height:1,width:26,background:B.accent,opacity:.45,transform:"translateY(-5px)"}} />
      <h2 style={{margin:0,fontFamily:H,fontSize:20,fontWeight:600,fontStyle:"italic",color:B.accent,letterSpacing:.2}}>{children}</h2>
    </div>
  );

  /* ── PRACTICE VIEW ── */
  if (view === "practice" && practiceId) {
    const p = PRACTICES.find(x=>x.id===practiceId);
    return (
      <div style={css}>
        <style>{`@keyframes up{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}} /*mo*/ @keyframes pop{0%{transform:scale(1)}35%{transform:scale(1.05)}70%{transform:scale(.99)}100%{transform:scale(1)}} @media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:200ms!important}} .pressable{transition:transform 140ms cubic-bezier(0.23,1,0.32,1)} .pressable:active{transform:scale(0.97)} button{color:inherit}`}</style>
        <div ref={ref} style={{...wrap,paddingTop:28,paddingBottom:48}}>
          <button onClick={()=>{setView("home");setPracticeId(null);setPracticeFor(null);}} style={{fontSize:12,fontFamily:F,fontWeight:500,color:B.txl,background:"none",border:"none",cursor:"pointer",padding:"8px 0",marginBottom:24,borderBottom:`1.5px solid ${B.txl}30`}}>Back</button>
          <div style={{animation:"up .4s cubic-bezier(0.23,1,0.32,1) both"}}>
            {practiceFor && <p style={{fontFamily:H,fontSize:18,fontStyle:"italic",color:B.accent,marginBottom:6}}>{practiceFor.charAt(0).toUpperCase()+practiceFor.slice(1)} reset</p>}
            <h2 style={{fontSize:22,fontWeight:600,fontFamily:H,marginBottom:8,}}>{p.name}</h2>
            <p style={{fontSize:13,color:B.accent,fontWeight:500,marginBottom:20}}>{p.when}</p>
            <p style={{fontSize:14,lineHeight:1.75,marginBottom:24}}>{p.desc}</p>

            {p.id !== "ground" ? (
              <div style={{background:B.wh,borderRadius:12,padding:"28px 24px",border:`1px solid ${B.accent}20`,marginBottom:24}}>
                <BreathTimer practice={p} onDone={()=>{ if(practiceFor){ const cur=data.days?.[today()]||{}; if(!cur[practiceFor]){ const d={...data,days:{...data.days,[today()]:{...cur,[practiceFor]:true}}}; if(!d.startDate)d.startDate=today(); setData(d);} } }} />
              </div>
            ) : (
              <div style={{background:B.wh,borderRadius:12,padding:"28px 24px",border:`1px solid ${B.accent}20`,marginBottom:24}}>
                {p.steps.map((s,i)=>(
                  <div key={i} style={{display:"flex",gap:12,marginBottom:i<p.steps.length-1?16:0,alignItems:"flex-start"}}>
                    <span style={{width:24,height:24,minWidth:24,borderRadius:"50%",background:B.accent,color:B.wh,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:600}}>{i+1}</span>
                    <p style={{fontSize:14,lineHeight:1.7,paddingTop:2}}>{s}</p>
                  </div>
                ))}
              </div>
            )}

            <div style={{padding:"20px",borderRadius:10,background:B.accentL,border:`1px solid ${B.accent}15`,marginBottom:24}}>
              <Lbl>The science</Lbl>
              <p style={{fontSize:13,lineHeight:1.75,color:B.txm}}>{p.science}</p>
            </div>

            <button onClick={completePractice} style={{width:"100%",padding:"16px",fontSize:14,fontWeight:600,fontFamily:F,color:B.wh,background:B.accent,border:"none",borderRadius:8,cursor:"pointer",letterSpacing:.5,transition:"background .2s"}}
              onMouseEnter={e=>e.target.style.background=B.accentD} onMouseLeave={e=>e.target.style.background=B.accent}>
              {practiceFor ? `Mark ${practiceFor} complete` : "Done"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ── HOME VIEW ── */
  return (
    <div style={css}>
      <style>{`@keyframes up{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}} /*mo*/ @keyframes pop{0%{transform:scale(1)}35%{transform:scale(1.05)}70%{transform:scale(.99)}100%{transform:scale(1)}} @media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:200ms!important}} .pressable{transition:transform 140ms cubic-bezier(0.23,1,0.32,1)} .pressable:active{transform:scale(0.97)} button{color:inherit} @keyframes pulse{0%,100%{opacity:.6}50%{opacity:1}}`}</style>
      <div ref={ref} style={{...wrap,paddingTop:40,paddingBottom:56}}>
        {/* Logo */}
        <div style={{textAlign:"center",marginBottom:32,animation:"up .5s cubic-bezier(0.23,1,0.32,1) both"}}>
          <Logo />
        </div>

        {/* Title */}
        <div style={{textAlign:"center",marginBottom:40,animation:"up .6s cubic-bezier(0.23,1,0.32,1) .2s both"}}>
          {dayNum() > 0 && (
            <div style={{display:"flex",justifyContent:"center",alignItems:"baseline",gap:8,marginBottom:14}}>
              <span style={{fontFamily:H,fontSize:30,fontWeight:600,fontStyle:"italic",color:B.accent,lineHeight:1}}>Day {dayNum()}</span>
              <span style={{fontFamily:F,fontSize:12,fontWeight:600,letterSpacing:2,textTransform:"uppercase",color:B.txl}}>of seven</span>
            </div>
          )}
          <h1 style={{fontFamily:H,fontSize:"clamp(40px,13vw,58px)",fontWeight:600,lineHeight:.96,letterSpacing:-1,marginBottom:18}}>
            Reset at the<br/><span style={{fontStyle:"italic",color:B.accent}}>nervous system.</span>
          </h1>
          <p style={{fontSize:15,color:B.txm,lineHeight:1.7,maxWidth:400,margin:"0 auto"}}>Three practices that work at the level of your autonomic nervous system — not the level of thought.</p>
        </div>

        {/* Today's reset — action-first */}
        <div style={{animation:"up .5s cubic-bezier(0.23,1,0.32,1) .25s both",marginBottom:28}}>
          <div style={{display:"flex",alignItems:"baseline",justifyContent:"space-between",gap:12,marginBottom:12}}>
            <div style={{display:"flex",alignItems:"baseline",gap:12}}>
              <span style={{height:1,width:26,background:B.accent,opacity:.45,transform:"translateY(-5px)"}} />
              <h2 style={{margin:0,fontFamily:H,fontSize:20,fontWeight:600,fontStyle:"italic",color:B.accent,letterSpacing:.2}}>Today's reset</h2>
            </div>
            <span style={{fontFamily:F,fontSize:11,fontWeight:600,letterSpacing:1.5,textTransform:"uppercase",color:doneCount===3?B.accent:B.txl}}>{doneCount===3?"Complete ✓":`${doneCount} of 3`}</span>
          </div>
          <p style={{fontSize:13,color:B.txm,lineHeight:1.6,marginBottom:16}}>{doneCount===3?"All three windows complete. Your nervous system has a practiced path back today.":"Tap a window to begin its guided practice — it checks off when you finish."}</p>
          <div style={{background:B.wh,borderRadius:12,padding:"4px 20px",border:`1px solid ${B.accent}15`}}>
            {SEVEN_DAY.map((item,i)=>{
              const key = item.time.toLowerCase();
              const isDone = todayData[key];
              return (
                <div key={i} style={{display:"flex",alignItems:"center",gap:14,padding:"16px 0",borderBottom:i<2?`1px solid ${B.tx}08`:"none"}}>
                  <button onClick={()=>{toggleCheck(key);if(!data.startDate)startDay();}} role="checkbox" aria-checked={!!isDone} aria-label={`${item.time} practice done`} style={{width:28,height:28,minWidth:28,borderRadius:6,border:`2px solid ${isDone?B.accent:B.ln}`,background:isDone?B.accent:"transparent",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .2s"}}>
                    {isDone && <span style={{color:B.wh,fontSize:14,fontWeight:700}}>{"✓"}</span>}
                  </button>
                  <button onClick={()=>openPractice(item.practice,key)} style={{flex:1,display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,background:"none",border:"none",cursor:"pointer",fontFamily:F,textAlign:"left",padding:0}}>
                    <span style={{opacity:isDone?.8:1}}>
                      <span style={{display:"block",fontSize:14,fontWeight:600,marginBottom:2}}>{item.time}</span>
                      <span style={{display:"block",fontSize:13,color:B.txm,lineHeight:1.6}}>{item.task}</span>
                    </span>
                    <span style={{color:B.accent,fontSize:11,fontWeight:600,letterSpacing:1,textTransform:"uppercase",whiteSpace:"nowrap"}}>{isDone?"Redo":"Begin ›"}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Streak reward */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:20,marginBottom:32,padding:"24px 0",animation:celebrate?"pop .6s cubic-bezier(0.23,1,0.32,1)":undefined,borderTop:`1px solid ${B.tx}12`,borderBottom:`1px solid ${B.tx}12`}}>
          <p style={{fontFamily:H,fontSize:"clamp(64px,20vw,92px)",fontWeight:600,color:B.accent,lineHeight:.8,letterSpacing:-3}}>{streak}</p>
          <div>
            <p style={{fontSize:13,letterSpacing:2.5,textTransform:"uppercase",fontWeight:600,color:B.tx}}>consecutive</p>
            <p style={{fontSize:13,letterSpacing:2.5,textTransform:"uppercase",fontWeight:600,color:B.txl}}>days regulated</p>
            {dayNum()>0 && <p style={{fontFamily:H,fontSize:15,fontStyle:"italic",color:B.accent,marginTop:6}}>Day {dayNum()} of seven</p>}
          </div>
        </div>

        {/* Practice library + education (collapsible) */}
        <Accordion title="All reset practices">
          {PRACTICES.map((p,i)=>(
            <button key={i} onClick={()=>openPractice(p.id)} style={{display:"flex",width:"100%",textAlign:"left",alignItems:"baseline",gap:18,padding:"18px 0",background:"none",border:"none",borderBottom:i<PRACTICES.length-1?`1px solid ${B.tx}12`:"none",cursor:"pointer",fontFamily:F,transition:"opacity .2s"}}
              onMouseEnter={e=>{e.currentTarget.style.opacity=.9}} onMouseLeave={e=>{e.currentTarget.style.opacity=1}}>
              <span style={{fontFamily:H,fontSize:28,fontWeight:600,fontStyle:"italic",color:B.accent,lineHeight:.9,minWidth:34}}>{`0${i+1}`}</span>
              <div style={{flex:1}}>
                <p style={{fontSize:16,fontWeight:600,fontFamily:H,marginBottom:3,color:B.tx}}>{p.name}</p>
                <p style={{fontSize:13,color:B.txm,lineHeight:1.55}}>{p.when}</p>
              </div>
              <span style={{color:B.accent,fontSize:20,alignSelf:"center",lineHeight:1}}>{"›"}</span>
            </button>
          ))}
        </Accordion>

        {/* Understand (collapsible education) */}
        <Accordion title="Understand your nervous system">
        <div style={{marginBottom:32}}>
          <Lbl>The three nervous system states</Lbl>

          {/* Visual diagram */}
          <div style={{background:B.wh,borderRadius:12,padding:"24px 16px",border:`1px solid ${B.accent}15`,marginBottom:16}}>
            <svg width="100%" viewBox="0 0 400 320" style={{display:"block"}}>
              {/* Hyperarousal zone */}
              <rect x="60" y="10" width="280" height="80" rx="8" fill={B.fill} stroke={B.pri} strokeWidth="0.5" strokeOpacity="0.3"/>
              <text x="200" y="36" textAnchor="middle" style={{fontSize:11,fontWeight:600,fill:B.pri,fontFamily:"Outfit"}}>HYPERAROUSAL</text>
              <text x="200" y="52" textAnchor="middle" style={{fontSize:9,fill:B.txm,fontFamily:"Outfit"}}>Sympathetic activation</text>
              <text x="200" y="68" textAnchor="middle" style={{fontSize:8,fill:B.txl,fontFamily:"Outfit"}}>Racing thoughts · tension · reactivity · can't sleep</text>

              {/* Upward arrow label */}
              <text x="38" y="44" textAnchor="middle" style={{fontSize:8,fill:B.pri,fontFamily:"Outfit",fontWeight:500}}>{"↑"}</text>
              <text x="38" y="58" textAnchor="middle" style={{fontSize:7,fill:B.txl,fontFamily:"Outfit",letterSpacing:"0.5px"}}>FIGHT</text>

              {/* Window of tolerance - highlighted center */}
              <rect x="40" y="100" width="320" height="100" rx="10" fill={B.accentL} stroke={B.accent} strokeWidth="1.5"/>
              <text x="200" y="128" textAnchor="middle" style={{fontSize:13,fontWeight:600,fill:B.accent,fontFamily:"Outfit"}}>WINDOW OF TOLERANCE</text>
              <text x="200" y="146" textAnchor="middle" style={{fontSize:10,fill:B.accent,fontFamily:"Outfit"}}>Ventral vagal — regulated</text>
              <text x="200" y="164" textAnchor="middle" style={{fontSize:8,fill:B.txm,fontFamily:"Outfit"}}>Clear thinking · connection · calm · can handle stress</text>

              {/* Bracket lines */}
              <line x1="35" y1="105" x2="35" y2="195" stroke={B.accent} strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="35" y1="105" x2="40" y2="105" stroke={B.accent} strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="35" y1="195" x2="40" y2="195" stroke={B.accent} strokeWidth="1.5" strokeLinecap="round"/>
              <text x="22" y="153" textAnchor="middle" style={{fontSize:7,fill:B.accent,fontFamily:"Outfit",fontWeight:600}} transform="rotate(-90,22,153)">SAFE ZONE</text>

              {/* Width arrows inside window */}
              <line x1="120" y1="185" x2="280" y2="185" stroke={B.accent} strokeWidth="0.5" strokeDasharray="3 2" strokeOpacity="0.5"/>
              <text x="200" y="196" textAnchor="middle" style={{fontSize:7,fill:B.accent,fontFamily:"Outfit",fontStyle:"italic"}}>Width expands with consistent practice</text>

              {/* Hypoarousal zone */}
              <rect x="60" y="210" width="280" height="80" rx="8" fill={B.accL} stroke={B.acc} strokeWidth="0.5" strokeOpacity="0.3"/>
              <text x="200" y="236" textAnchor="middle" style={{fontSize:11,fontWeight:600,fill:B.acc,fontFamily:"Outfit"}}>HYPOAROUSAL</text>
              <text x="200" y="252" textAnchor="middle" style={{fontSize:9,fill:B.txm,fontFamily:"Outfit"}}>Dorsal vagal shutdown</text>
              <text x="200" y="268" textAnchor="middle" style={{fontSize:8,fill:B.txl,fontFamily:"Outfit"}}>Numb · foggy · disconnected · going through motions</text>

              {/* Downward arrow label */}
              <text x="38" y="244" textAnchor="middle" style={{fontSize:8,fill:B.acc,fontFamily:"Outfit",fontWeight:500}}>{"↓"}</text>
              <text x="38" y="258" textAnchor="middle" style={{fontSize:7,fill:B.txl,fontFamily:"Outfit",letterSpacing:"0.5px"}}>FREEZE</text>

              {/* Cycling arrows on right side */}
              <path d="M370 60 C385 60 385 150 370 150" fill="none" stroke={B.pri} strokeWidth="0.8" strokeOpacity="0.4"/>
              <path d="M370 150 C385 150 385 245 370 245" fill="none" stroke={B.acc} strokeWidth="0.8" strokeOpacity="0.4"/>
              <text x="392" y="108" textAnchor="start" style={{fontSize:7,fill:B.txl,fontFamily:"Outfit",fontStyle:"italic"}} transform="rotate(90,392,108)">most women cycle here</text>

              {/* Bottom caption */}
              <text x="200" y="310" textAnchor="middle" style={{fontSize:8,fill:B.txl,fontFamily:"Outfit",fontStyle:"italic"}}>The goal is not to never leave your window. The goal is to have a practiced path back.</text>
            </svg>
          </div>

          {[
            { name:"Ventral Vagal", sub:"Safe, connected, regulated", desc:"You can think clearly, connect with others, solve problems, and tolerate frustration. This is where you want to spend most of your time.", c:B.accent, cL:B.accentL },
            { name:"Sympathetic", sub:"Fight or flight", desc:"Heart rate increases. Muscles tense. Breathing becomes shallow. This is not a flaw — it is survival. The problem is when it becomes your default.", c:B.pri, cL:B.fill },
            { name:"Dorsal Vagal", sub:"Shutdown, conservation", desc:"Energy drops. Motivation disappears. You may feel numb, disconnected, or like you’re going through the motions. This is not laziness — it is conservation mode.", c:B.acc, cL:B.accL },
          ].map((s,i)=>(
            <div key={i} style={{display:"flex",gap:18,alignItems:"baseline",padding:"20px 0",borderBottom:i<2?`1px solid ${B.tx}12`:"none"}}>
              <span style={{fontFamily:H,fontSize:30,fontWeight:600,fontStyle:"italic",color:s.c,lineHeight:.9,minWidth:38}}>{`0${i+1}`}</span>
              <div>
                <p style={{fontSize:15,fontWeight:600,color:s.c}}>{s.name}</p>
                <p style={{fontSize:12,color:B.txm,fontWeight:500,marginBottom:8}}>{s.sub}</p>
                <p style={{fontSize:13,lineHeight:1.7,color:B.tx}}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Window of tolerance */}
        <div style={{padding:"24px 20px",borderRadius:12,background:B.accentL,border:`1px solid ${B.accent}18`,marginBottom:8}}>
          <Lbl>Your window of tolerance</Lbl>
          <p style={{fontSize:14,lineHeight:1.8}}>The range of activation within which you can function well. Above it is hyperarousal. Below it is shutdown. The width is not fixed — it narrows when you’re sleep-deprived, hungry, or carrying unprocessed stress. It widens with consistent practices that signal safety.</p>
          <p style={{fontSize:13,lineHeight:1.7,color:B.txm,marginTop:12,fontStyle:"italic"}}>This is why your wellness habits fail on hard weeks: when your window narrows, practices that felt manageable suddenly feel impossible. That’s not weakness. That’s nervous system math.</p>
        </div>
        </Accordion>

        {/* Day-3 AI insight + paid CTA */}
        {dayNum() >= 3 && (
          <div style={{padding:"28px 24px",background:B.accent,borderRadius:12,marginBottom:32,animation:"up .5s cubic-bezier(0.23,1,0.32,1) both"}}>
            <p style={{fontSize:10,fontWeight:600,letterSpacing:3,textTransform:"uppercase",color:"rgba(255,255,255,.9)",marginBottom:12}}>Day 3 · Your first pattern</p>
            <p style={{fontSize:15,fontWeight:500,lineHeight:1.6,color:B.wh,marginBottom:18}}>{getDay3Insight(data)}</p>
            <p style={{fontSize:13,lineHeight:1.7,color:"rgba(255,255,255,.92)",marginBottom:20}}>The <strong style={{fontWeight:600,color:B.wh}}>Regulation Mastery Kit</strong> turns this into a 30-day protocol — guided practices, state tracking, and weekly nervous-system insights.</p>
            <a className="pressable" href="https://lovelarice.com/products/regulation-mastery-kit" style={{display:"inline-block",textDecoration:"none",padding:"14px 36px",fontSize:13,fontWeight:600,fontFamily:F,color:B.accent,background:B.wh,border:"none",borderRadius:8,cursor:"pointer",letterSpacing:1,textTransform:"uppercase"}}>Get the Mastery Kit</a>
          </div>
        )}

        {/* Footer */}
        <div style={{textAlign:"center",paddingTop:20}}>
          <p style={{fontSize:11,color:B.txl,letterSpacing:3,textTransform:"uppercase",fontWeight:600}}>Regulate · Root · Reclaim</p>
          <p style={{fontSize:11,color:B.txl,marginTop:6}}>@lovelarice</p>
        </div>
      </div>
    </div>
  );
}
