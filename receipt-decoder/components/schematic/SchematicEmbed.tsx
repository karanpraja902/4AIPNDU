"use client";

import { SchematicEmbed as SchematicEmbedComponent } from "@schematichq/schematic-components";

interface SchematicEmbedProps {
    accessToken: string;
    componentId: string;
}

function SchematicEmbed({ accessToken, componentId }: SchematicEmbedProps) {
    return <SchematicEmbedComponent accessToken={accessToken} id={componentId} />;
}

export default SchematicEmbed;