# jQuery Sameheight Responsive

A lightweight jQuery plugin that sets all selected elements to the height of the tallest one. Perfect for creating equal-height columns in a responsive layout.

## Usage

```js
$('.column').sameheight();
```

Multiple groups are supported — each group is tracked independently:

```js
$('.column').sameheight();
$('.card').sameheight();
```

## What changed in v2.0

### Fixed: global variable leak
`thisSelector` was declared without `var`, silently leaking into the global scope. All variables are now properly scoped inside the plugin closure.

### Fixed: broken jQuery 3 compatibility
The plugin relied on `$(...).selector`, a property that was deprecated in jQuery 1.7 and **removed in jQuery 3.0**. The resize handler would silently break on any modern jQuery version. The plugin now uses an internal registry of jQuery collections instead.

### Fixed: only one group survived resize
Every call to `.sameheight()` overwrote the previous selector, so only the last group was recalculated on resize. The registry now tracks all groups and updates each one correctly.

### Improved: debounced resize handler
The resize event previously fired the recalculation on every pixel of window movement. A 100ms debounce now prevents unnecessary work without any noticeable delay.

### Improved: accurate height comparison
`height()` excludes padding when comparing element heights, which could result in mismatched heights. Replaced with `outerHeight()` so padding is included in the measurement.

### Improved: modern event binding
Replaced the deprecated `.resize()` shorthand with `.on('resize', ...)`, the recommended approach since jQuery 1.7.

---

### Copyright
Diederik Lascaris 2011–2026, Runesa

### License
Licensed under the MIT licence
