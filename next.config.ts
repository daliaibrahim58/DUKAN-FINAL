import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
    images:{
        domains: ['dukanabdulaziz.b-cdn.net' , 'zedev.b-cdn.net' , 'www.raneen.com'],
    }
};

export default withNextIntl(nextConfig);
