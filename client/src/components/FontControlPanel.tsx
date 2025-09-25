import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Toggle } from "@/components/ui/toggle";
import { Upload, Type, Palette, Bold } from "lucide-react";

interface FontSettings {
  fontFamily: string;
  fontSize: number;
  color: string;
  isBold: boolean;
}

interface FontControlPanelProps {
  fontSettings: FontSettings;
  availableFonts: string[];
  onSettingsChange: (settings: FontSettings) => void;
  onFontUpload: (file: File) => void;
}

export default function FontControlPanel({
  fontSettings,
  availableFonts,
  onSettingsChange,
  onFontUpload
}: FontControlPanelProps) {
  const [colorPickerOpen, setColorPickerOpen] = useState(false);

  const colorPresets = [
    "#000000", "#1f2937", "#374151", "#6b7280",
    "#dc2626", "#ea580c", "#d97706", "#ca8a04",
    "#16a34a", "#059669", "#0891b2", "#0284c7",
    "#7c3aed", "#9333ea", "#c2410c", "#be123c"
  ];

  const handleFontUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && (file.name.endsWith('.ttf') || file.name.endsWith('.otf'))) {
      onFontUpload(file);
      console.log('Font upload triggered:', file.name);
    }
  };

  return (
    <Card className="w-80 h-fit">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Type className="w-5 h-5" />
          Font Controls
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Font Family */}
        <div className="space-y-2">
          <Label htmlFor="font-family" className="text-sm font-medium">Font Family</Label>
          <Select
            value={fontSettings.fontFamily}
            onValueChange={(value) => onSettingsChange({ ...fontSettings, fontFamily: value })}
          >
            <SelectTrigger data-testid="select-font-family">
              <SelectValue placeholder="Select font" />
            </SelectTrigger>
            <SelectContent>
              {availableFonts.map((font) => (
                <SelectItem key={font} value={font} style={{ fontFamily: font }}>
                  {font}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Font Size */}
        <div className="space-y-2">
          <Label htmlFor="font-size" className="text-sm font-medium">Font Size (px)</Label>
          <Input
            id="font-size"
            type="number"
            min="8"
            max="72"
            value={fontSettings.fontSize}
            onChange={(e) => onSettingsChange({ ...fontSettings, fontSize: parseInt(e.target.value) || 14 })}
            data-testid="input-font-size"
            className="h-8"
          />
        </div>

        {/* Color */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Color</Label>
          <div className="flex items-center gap-2">
            <Input
              type="color"
              value={fontSettings.color}
              onChange={(e) => onSettingsChange({ ...fontSettings, color: e.target.value })}
              data-testid="input-color-picker"
              className="w-12 h-8 p-1 rounded-md"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => setColorPickerOpen(!colorPickerOpen)}
              data-testid="button-color-presets"
              className="h-8"
            >
              <Palette className="w-4 h-4" />
            </Button>
          </div>
          
          {colorPickerOpen && (
            <div className="grid grid-cols-4 gap-1 p-2 border rounded-md">
              {colorPresets.map((color) => (
                <button
                  key={color}
                  className="w-6 h-6 rounded-sm border border-border hover-elevate"
                  style={{ backgroundColor: color }}
                  onClick={() => {
                    onSettingsChange({ ...fontSettings, color });
                    setColorPickerOpen(false);
                  }}
                  data-testid={`color-preset-${color}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Bold Toggle */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Style</Label>
          <Toggle
            pressed={fontSettings.isBold}
            onPressedChange={(pressed) => onSettingsChange({ ...fontSettings, isBold: pressed })}
            data-testid="toggle-bold"
            className="h-8"
          >
            <Bold className="w-4 h-4" />
            Bold
          </Toggle>
        </div>

        {/* Upload Font */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Add Font</Label>
          <div className="relative">
            <input
              type="file"
              accept=".ttf,.otf"
              onChange={handleFontUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              data-testid="input-font-upload"
            />
            <Button variant="outline" className="w-full h-8">
              <Upload className="w-4 h-4 mr-2" />
              Upload Font File
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Supports .ttf and .otf files
          </p>
        </div>
      </CardContent>
    </Card>
  );
}