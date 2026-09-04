use std::io::{self, BufRead};
use tracing::{error, info};

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    tracing_subscriber::fmt::init();
    info!("1C-Studio Core Engine v{}", env!("CARGO_PKG_VERSION"));

    let stdin = io::stdin();
    let stdout = io::stdout();
    let mut handle = stdout.lock();

    // Read lines from stdin for basic JSON-RPC / IPC communication
    for line in stdin.lock().lines() {
        let line = match line {
            Ok(l) => l,
            Err(e) => {
                error!("Error reading line: {e}");
                break;
            }
        };

        if line.trim().is_empty() {
            continue;
        }

        if let Ok(req) = serde_json::from_str::<server::mcp::McpRequest>(&line) {
            let response = server::mcp::handle_mcp_request(req);
            if let Ok(resp_json) = serde_json::to_string(&response) {
                use std::io::Write;
                let _ = writeln!(handle, "{resp_json}");
                let _ = handle.flush();
            }
        }
    }

    Ok(())
}

#[cfg(test)]
mod tests {
    #[test]
    fn test_core_engine_version() {
        assert_eq!("0.1.0", env!("CARGO_PKG_VERSION"));
    }
}
