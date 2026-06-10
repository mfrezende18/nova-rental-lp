import sys
import re
import os

def main():
    if len(sys.argv) < 2:
        print("Uso: python update_domain.py <novo-dominio>")
        print("Exemplo: python update_domain.py www.meunovodominio.com.br")
        sys.exit(1)

    new_domain = sys.argv[1].strip()
    
    # Strip protocol if present
    new_domain = re.sub(r'^https?://', '', new_domain)
    # Strip trailing slash if present
    new_domain = new_domain.rstrip('/')
    
    old_domain = "www.novarental.com.br"
    old_domain_clean = "novarental.com.br"
    
    print(f"Atualizando o domínio de '{old_domain}' para '{new_domain}'...")
    
    # 1. Update public/CNAME
    cname_path = "public/CNAME"
    if os.path.exists(cname_path):
        with open(cname_path, "w", encoding="utf-8") as f:
            f.write(new_domain)
        print(f"✓ Atualizado {cname_path}")
    else:
        print(f"✗ Erro: {cname_path} não encontrado.")

    # Files to update
    files_to_update = ["index.html", "mobile.html", "public/sitemap.xml"]
    
    for file_path in files_to_update:
        if os.path.exists(file_path):
            with open(file_path, "r", encoding="utf-8") as f:
                content = f.read()
            
            # Replace old domains with new domain
            new_content = content.replace(old_domain, new_domain)
            # Replace clean old domain if any remaining
            new_content = new_content.replace(old_domain_clean, new_domain)
            
            with open(file_path, "w", encoding="utf-8") as f:
                f.write(new_content)
            print(f"✓ Atualizado {file_path}")
        else:
            print(f"⚠ Aviso: {file_path} não encontrado.")
            
    print("\nSucesso! O domínio foi atualizado em todos os arquivos de SEO, sitemap e CNAME.")
    print("Agora basta executar os seguintes comandos para subir no GitHub:")
    print("  git add .")
    print("  git commit -m \"chore: update domain to " + new_domain + "\"")
    print("  git push")

if __name__ == "__main__":
    main()
