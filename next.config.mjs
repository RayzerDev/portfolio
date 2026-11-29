/** @type {import('next').NextConfig} */

const securityHeaders = [
    {
        key: 'X-Frame-Options',
        value: 'DENY',
    },
    {
        key: 'X-Content-Type-Options',
        value: 'nosniff',
    },
    {
        key: 'Referrer-Policy',
        value: 'strict-origin-when-cross-origin',
    },
    {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
    },
    {
        key: 'X-XSS-Protection',
        value: '1; mode=block',
    },
    {
        key: 'Cross-Origin-Opener-Policy',
        value: 'same-origin',
    },
    {
        key: 'X-DNS-Prefetch-Control',
        value: 'on',
    },
    {
        key: 'Strict-Transport-Security',
        value: 'max-age=63072000; includeSubDomains; preload',
    },
];

const nextConfig = {
    serverExternalPackages: ['@react-pdf/renderer'],
    turbopack: {
        root: process.cwd(),
    },
    // Old multi-page routes now live as sections of the one-page home
    async redirects() {
        return [
            {source: '/skills', destination: '/#skills', permanent: true},
            {source: '/projects', destination: '/#projects', permanent: true},
            {source: '/contact', destination: '/#contact', permanent: true},
        ];
    },
    async headers() {
        return [
            {
                source: '/(.*)',
                headers: securityHeaders,
            },
        ];
    },
    webpack(config) {
        config.module.rules.push({
            test: /\.geojson$/,
            type: 'json',
        });
        return config;
    },
};

export default nextConfig;

