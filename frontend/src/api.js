import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

const http = axios.create({ baseURL: API, timeout: 15000 });

// Content
export const fetchTestimonials = () => http.get('/testimonials').then((r) => r.data);
export const fetchCaseStudies = () => http.get('/case-studies').then((r) => r.data);
export const fetchBlogPosts = () => http.get('/blog-posts').then((r) => r.data);
export const fetchPricing = () => http.get('/pricing').then((r) => r.data);
export const fetchFaqs = () => http.get('/faqs').then((r) => r.data);
export const fetchStats = () => http.get('/stats').then((r) => r.data);

// Writes
export const submitLead = (payload) => http.post('/leads', payload).then((r) => r.data);
export const subscribeNewsletter = (email) => http.post('/newsletter', { email }).then((r) => r.data);
export const submitContact = (payload) => http.post('/contact', payload).then((r) => r.data);
