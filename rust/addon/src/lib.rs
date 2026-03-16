use napi_derive::napi;

#[napi]
mod test {
  #[napi]
  pub fn hello() -> String {
    "world".to_string()
  }

  #[napi]
  pub fn foo() -> String {
    "bar".to_string()
  }
}

#[napi]
mod calc {
  #[napi(js_name = "loop")]
  pub async fn loop_count(size: i32) -> i32 {
    let mut count: i32 = 0;
    for i in 0..size {
      count ^= i;
    }
    count
  }
}
