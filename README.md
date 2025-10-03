# JSON Editor Web Component

A simple, dependency-free web component wrapper around [josdejong/jsoneditor](https://github.com/josdejong/jsoneditor).

## Usage

### From CDN (once deployed)

```html
<script src="https://YOUR-USERNAME.github.io/json-editor-component/json-editor.js"></script>

<json-editor name="data" mode="code"></json-editor>
```

### Local Development

```html
<script src="json-editor.js"></script>

<json-editor name="data" mode="code"></json-editor>
```

## Attributes

- `name` - Form field name (default: "data")
- `mode` - Editor mode: "code" or "tree" (default: "code")
- `modes` - Comma-separated list of available modes (default: "code,tree")
- `value` - Initial JSON value as string
- `height` - Minimum height (default: "300px")

## Properties

- `value` - Get/set JSON as string
- `json` - Get/set JSON as object

## Events

- `change` - Fired when JSON changes, contains `detail.json` or `detail.text`

## Example

```html
<!DOCTYPE html>
<html>
<head>
    <script src="json-editor.js"></script>
</head>
<body>
    <form>
        <label>
            Data (JSON)
            <json-editor name="data" mode="code"></json-editor>
        </label>
        <button type="submit">Submit</button>
    </form>
</body>
</html>
```

## License

MIT
