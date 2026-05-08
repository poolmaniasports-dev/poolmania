export const metadata = {
title: 'Pool Mania',
description: 'Premium Swimming Competition Platform',
}

import '../styles/globals.css'

export default function RootLayout({
children,
}: {
children: React.ReactNode
}) {
return (
<html lang="en">
<body>{children}</body>
</html>
)
}
