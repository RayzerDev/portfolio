/** @type {import('next').NextConfig} */

const nextConfig = {
    // Old multi-page routes now live as sections of the one-page home
    async redirects() {
        return [
            {source: '/skills', destination: '/#skills', permanent: true},
            {source: '/projects', destination: '/#projects', permanent: true},
            {source: '/contact', destination: '/#contact', permanent: true},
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
