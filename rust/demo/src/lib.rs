use napi_derive::napi;

#[napi]
pub fn hello() -> String {
  "world".to_string()
}
