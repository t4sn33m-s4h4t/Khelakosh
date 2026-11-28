/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // ছি-বুড়ি আলাদা খেলা নয় — বৌচির রূপ। এই ঠিকানায় গেলে বৌচির পাতায় পাঠানো হয়।
      { source: "/khela/chhi-buri", destination: "/khela/bouchi", permanent: false },
    ];
  },
};
module.exports = nextConfig;
