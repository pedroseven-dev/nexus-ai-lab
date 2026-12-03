import { ExternalLink, Heart } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { Tool } from "@/lib/data";

export function ToolDialog({ tool, onClose, fav, onFav }: { tool: Tool | null; onClose: () => void; fav: boolean; onFav: () => void }) {
  return (
    <Dialog open={!!tool} onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        {tool && (
          <>
            <DialogHeader>
              <p className="font-mono text-xs text-primary">{tool.category} · {tool.maker}</p>
              <DialogTitle className="text-2xl">{tool.name}</DialogTitle>
              <DialogDescription>{tool.summary}</DialogDescription>
            </DialogHeader>
            <dl className="grid gap-3 text-sm">
              <div><dt className="text-muted-foreground">Modalidades</dt><dd>{tool.modalities.join(", ")}</dd></div>
              <div><dt className="text-muted-foreground">Ideal para</dt><dd>{tool.idealFor}</dd></div>
              <div><dt className="text-muted-foreground">Ponto de atenção</dt><dd>{tool.attention}</dd></div>
              <div><dt className="text-muted-foreground">Código aberto</dt><dd>{tool.openSource}</dd></div>
            </dl>
            <p className="text-xs text-muted-foreground">Preços e recursos mudam com frequência — confirme no site oficial.</p>
            <div className="flex flex-wrap gap-2">
              <Button asChild><a href={tool.url} target="_blank" rel="noopener noreferrer">Site oficial <ExternalLink className="size-4" /></a></Button>
              <Button variant="outline" onClick={onFav}><Heart className={`size-4 ${fav ? "fill-primary text-primary" : ""}`} />{fav ? "Favoritado" : "Favoritar"}</Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
