import * as React from "react"
import PageWithBreadcrumbs from "@/components/PageWithBreadcrumbs"
import { getRegistryItemFromJson } from "@/lib/utils/registry"
import Content from "@/components/custom/Content"
import CodeBlockComponent from "@/components/custom/CodeBlock"
import { RegistryItemHeader } from "@/components/custom/RegistryItemHeader"

const componentName = "text-utils"

export default function Page() {
  const registryItem = getRegistryItemFromJson(componentName)
  if (!registryItem) {
    return <p>No registry item found</p>
  }

  return (
    <PageWithBreadcrumbs>
      <RegistryItemHeader
        registryItem={registryItem}
        source="https://github.com/antoniobrandao/abui/blob/master/registry.json"
      />
      <Content>
        <div className="w-full flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <div className="text-sm font-medium">remove-text-box</div>
              <p className="text-sm text-muted-foreground max-w-[52ch]">
                Trims the leading and trailing half-leading above the cap height and below the alphabetic baseline, so
                text sits flush inside its box. Uses the CSS <code className="code-text">text-box</code> property.
              </p>
              <div className="w-full flex items-center border rounded-lg justify-center gap-8 min-h-[100px] p-4 md:p-10 relative bg-muted/30">
                <span className="text-4xl font-semibold bg-primary/15 leading-none">Default</span>
                <span className="text-4xl font-semibold bg-primary/15 leading-none remove-text-box">Trimmed</span>
              </div>
              <CodeBlockComponent
                code={[
                  {
                    language: "tsx",
                    filename: "basic-example.tsx",
                    code: `<span className="text-4xl font-semibold leading-none remove-text-box">Trimmed</span>`,
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </Content>
    </PageWithBreadcrumbs>
  )
}
