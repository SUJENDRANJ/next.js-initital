### Next.js:

#### Files :

    1. tsconfig.json :
        - what should type checked, ignored,rules to follow
    2. postcss :
        - tool used to process css with plugins (eg. tailwind),
        PostCSS is a tool that uses JavaScript plugins to transform CSS code.
    3. next-env.d.ts :
        - This file ensures Next.js types are picked up by the TypeScript compiler
    4. eslint.config.mjs :
        - configuration for ESLint
    5. next.config.ts :
        - TypeScript configuration file for a Next.js application
    6. .next :
        - contains cached data, compiled code (server-side and static assets),

#### Components :

    1. Normally all are server Component
    2. "use client"; on very top - Client Component

#### Routing

    1. folder name as route name
    2. Nested Route
    3. Dynamic Route
        - useParams = "use client", props = promise
