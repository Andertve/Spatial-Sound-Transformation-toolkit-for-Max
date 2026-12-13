// spatReverb_setup.js
//   spat_clust  -> spat5.cluster~  @mc 1 @channels N
//   spat_rev    -> spat5.reverb~   @mc 1 @channels N
//

// Inlets:
//   0: N  (channel count) -> sets @channels directly
//   1: O  (HOA order)     -> sets N = (O+1)^2, then updates both objects
//

inlets  = 2;
outlets = 0;

var N = 36; // channels (default = order-5 HOA bus)
var O = 5;  // HOA order

var W = 60, H = 12; // compact box size

function loadbang() {
    update_all();
}

function msg_int(v) {
    v = parseInt(v, 10);
    if (isNaN(v)) return;
    if (inlet === 0) {                 // channels directly
        N = Math.max(1, v);
        update_all();
    } else if (inlet === 1) {          // order -> channels = (O+1)^2
        O = Math.max(0, v);
        N = (O + 1) * (O + 1);
        update_all();
    }
}

// accept floats too (rounded)
function msg_float(f) {
    msg_int(Math.round(f));
}

function update_all() {
    update_cluster();
    update_reverb();
}

function update_cluster() {
    var x = 0, y = 0;
    var box = this.patcher.getnamed("spat_clust");
    if (box && box.rect && box.rect.length === 4) { x = box.rect[0]; y = box.rect[1]; }
    this.patcher.message("script", "replace", "spat_clust",
        "newex", x, y, W, H,
        "spat5.cluster~", "@mc", 1, "@channels", N);
    this.patcher.message("script", "sendbox", "spat_clust", "rect", x, y, x + W, y + H);
}

function update_reverb() {
    var x = 0, y = 0;
    var box = this.patcher.getnamed("spat_rev");
    if (box && box.rect && box.rect.length === 4) { x = box.rect[0]; y = box.rect[1]; }
    this.patcher.message("script", "replace", "spat_rev",
        "newex", x, y, W, H,
        "spat5.reverb~", "@mc", 1, "@channels", N);
    this.patcher.message("script", "sendbox", "spat_rev", "rect", x, y, x + W, y + H);
}