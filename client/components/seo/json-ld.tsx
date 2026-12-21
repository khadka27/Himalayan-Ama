import React from 'react';

interface JsonLdProps {
    data: Record<string, unknown> | Array<Record<string, unknown>> | null;
}

export function JsonLd({ data }: JsonLdProps) {
    if (!data) return null;

    return (
        <script
            type="application/ld+json"
            // Escape "<" so content such as a blog title containing "</script>" can't break out of the tag.
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
    );
}

export default JsonLd;
