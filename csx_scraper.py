import asyncio
import pandas as pd
from bs4 import BeautifulSoup
from playwright.async_api import async_playwright

async def scrape_csx_market_data():
    """
    Extracts live market data from the CSX Trade Summary page.
    We use Playwright because the CSX website is a modern Single Page Application (SPA),
    so standard 'requests' + 'BeautifulSoup' won't work (the data is loaded via JavaScript).
    """
    print("Starting Headless Browser...")
    async with async_playwright() as p:
        # Launch a headless Chromium browser
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()
        
        url = "https://csx.com.kh/market/stock/tradesummary.do"
        print(f"Navigating to {url}")
        
        # Go to the CSX page and wait for the network to stop loading data
        await page.goto(url, wait_until="networkidle")
        
        # Sometimes SPAs take an extra second to render the table rows
        await page.wait_for_timeout(2000) 
        
        # Grab the fully rendered HTML *after* JavaScript has executed
        html_content = await page.content()
        await browser.close()

    print("Extracting data with BeautifulSoup...")
    # Now we can use BeautifulSoup on the rendered HTML
    soup = BeautifulSoup(html_content, "html.parser")
    
    # Example logic: Find all tables on the page
    tables = soup.find_all("table")
    
    if not tables:
        print("No tables found on the page! The website structure might have changed.")
        return None
        
    # We will assume the main market data is the first large table
    # In a real production environment, you would find the table by its specific CSS class or ID
    for idx, table in enumerate(tables):
        # Convert HTML table to Pandas DataFrame
        df_list = pd.read_html(str(table))
        if df_list:
            df = df_list[0]
            print(f"\n--- Extracted Table {idx + 1} ---")
            print(df.head())
            
            # Save the daily dump to a CSV file (Simulating a Data Engineering Pipeline)
            filename = f"csx_daily_extract_table_{idx+1}.csv"
            df.to_csv(filename, index=False)
            print(f"✅ Data saved to {filename}")

if __name__ == "__main__":
    # Run the asynchronous scraping function
    asyncio.run(scrape_csx_market_data())
